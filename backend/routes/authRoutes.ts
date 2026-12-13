import { Router } from 'express'
import { rateLimit } from 'express-rate-limit'
import { loginUser, logOutUser, refreshToken } from '../controllers/authController'
import { verifyToken } from '../middlewares/authMiddleware'

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  message: { message: 'Too many login attempts, try again later' },
})

const router = Router()
router.post('/login', loginLimiter, loginUser)
router.post('/refresh', refreshToken)
router.post('/logout', verifyToken, logOutUser)
export default router
