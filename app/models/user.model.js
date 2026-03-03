import mongoose from 'mongoose'

// Q1 (Collections - 0.5 Grade): Users collection with name, email, password, phone, age fields
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    unique: true,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
  },
  age: {
    type: Number,
    min: 18,
    max: 60,
  },
})

const User = mongoose.model('User', userSchema)

export default User
