import crypto from 'crypto'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import User from '../../models/user.model.js'

// Encryption settings
const ALGORITHM = 'aes-256-cbc'
const ENCRYPTION_KEY = Buffer.from(
  process.env.ENCRYPTION_KEY || '01234567890123456789012345678901',
) // 32 bytes
const IV_LENGTH = 16

const encryptPhone = (text) => {
  const iv = crypto.randomBytes(IV_LENGTH)
  const cipher = crypto.createCipheriv(ALGORITHM, ENCRYPTION_KEY, iv)
  let encrypted = cipher.update(text)
  encrypted = Buffer.concat([encrypted, cipher.final()])
  return iv.toString('hex') + ':' + encrypted.toString('hex')
}

// Q-A1 (0.5 Grade): Signup (make sure that the email does not exist before) (hash password + encrypt phone)
export const signup = async (req, res) => {
  try {
    const { name, email, password, phone, age } = req.body

    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(409).json({ message: 'Email already exists' })
    }

    // Hash password (bcrypt)
    const hashedPassword = await bcrypt.hash(password, 10)

    // Encrypt phone (crypto - reversible)
    const encryptedPhone = encryptPhone(phone)

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      phone: encryptedPhone,
      age,
    })

    res.status(201).json({ message: 'User created successfully', user })
  } catch (error) {
    res
      .status(500)
      .json({ message: 'Error creating user', error: error.message })
  }
}

// Q-A2 (0.5 Grade): Create an API for authenticating users (Login) and return a JWT that contains the userId and will expire after "1 hour"
export const login = async (req, res) => {
  try {
    const { email, password } = req.body

    const user = await User.findOne({ email })
    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid password' })
    }

    // Generate JWT token with userId, expires after 1 hour
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET || 'secret',
      {
        expiresIn: '1h',
      },
    )

    res.status(200).json({ message: 'Login successful', token })
  } catch (error) {
    res.status(500).json({ message: 'Error logging in', error: error.message })
  }
}

// Q-A3 (0.5 Grade): Update logged-in user information (Except Password). If user wants to update email, check new email doesn't exist. Get userId from token not body
export const updateUser = async (req, res) => {
  try {
    const { userId } = req
    const { password, ...updateData } = req.body

    if (updateData.email) {
      const existingUser = await User.findOne({ email: updateData.email })
      if (existingUser && existingUser._id.toString() !== userId) {
        return res.status(409).json({ message: 'Email already exists' })
      }
    }

    const updatedUser = await User.findByIdAndUpdate(userId, updateData, {
      new: true,
    })
    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' })
    }

    res
      .status(200)
      .json({ message: 'User updated successfully', user: updatedUser })
  } catch (error) {
    res
      .status(500)
      .json({ message: 'Error updating user', error: error.message })
  }
}

// Q-A4 (0.5 Grade): Delete logged-in user. Get userId from token not body
export const deleteUser = async (req, res) => {
  try {
    const { userId } = req

    const deletedUser = await User.findByIdAndDelete(userId)
    if (!deletedUser) {
      return res.status(404).json({ message: 'User not found' })
    }

    res
      .status(200)
      .json({ message: 'User deleted successfully', user: deletedUser })
  } catch (error) {
    res
      .status(500)
      .json({ message: 'Error deleting user', error: error.message })
  }
}

// Q-A5 (0.5 Grade): Get logged-in user data by his ID. Get userId from token not body
export const getUser = async (req, res) => {
  try {
    const { userId } = req

    const user = await User.findById(userId)
    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    res.status(200).json({ message: 'User fetched successfully', user })
  } catch (error) {
    res
      .status(500)
      .json({ message: 'Error fetching user', error: error.message })
  }
}
