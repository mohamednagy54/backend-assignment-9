import mongoose from 'mongoose'

const connectDB = () => {
  mongoose
    .connect('mongodb://localhost:27017/Assignment-9')
    .then(() => {
      console.log('Database connected')
    })
    .catch((err) => {
      console.log('Database connection error', err)
    })
}

export { connectDB }
