import jwt from 'jsonwebtoken'

const auth = (req, res, next) => {
  try {
    const { authorization } = req.headers

    if (!authorization) {
      return res.status(401).json({ message: 'Token is required' })
    }

    // Remove "Bearer " prefix if present
    const token = authorization.startsWith('Bearer ')
      ? authorization.split(' ')[1]
      : authorization

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret')
    req.userId = decoded.userId

    next()
  } catch (error) {
    return res
      .status(401)
      .json({ message: 'Invalid or expired token', error: error.message })
  }
}

export default auth
