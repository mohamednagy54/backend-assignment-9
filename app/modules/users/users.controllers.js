import { Router } from 'express'
import auth from '../../middleware/auth.js'
import * as userService from './users.services.js'

const router = Router()

// Q-A1 (0.5 Grade): Signup (make sure that the email does not exist before) (hash password + encrypt phone)
router.post('/signup', userService.signup)

// Q-A2 (0.5 Grade): Create an API for authenticating users (Login) and return a JWT that contains the userId and will expire after "1 hour"
router.post('/login', userService.login)

// Q-A3 (0.5 Grade): Update logged-in user information (Except Password). Check new email doesn't exist. Get userId from token not body
router.patch('/', auth, userService.updateUser)

// Q-A4 (0.5 Grade): Delete logged-in user. Get userId from token not body
router.delete('/', auth, userService.deleteUser)

// Q-A5 (0.5 Grade): Get logged-in user data by his ID. Get userId from token not body
router.get('/', auth, userService.getUser)

export default router
