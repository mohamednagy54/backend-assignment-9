import 'dotenv/config'
import express from 'express'

import * as allRouter from './modules/index.js'
import { connectDB } from './DB/index.js'

const PORT = 3000
const app = express()

app.use(express.json())

connectDB()

app.use('/users', allRouter.userRouter)
app.use('/notes', allRouter.noteRouter)

app.listen(PORT, () => {
  console.log(`Server running on  http://localhost:${PORT}`)
})
