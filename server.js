require('dotenv').config()
const express = require('express')
const cors = require('cors')
const session = require('express-session')
const { db } = require('./config')
const { notFound, errorHandler } = require('./middleware/errorMiddleware')

const userRoutes = require('./routes/userRoutes')
const courseRoutes = require('./routes/courseRoutes')
const materialRoutes = require('./routes/materialRoutes')
const studentRoutes = require('./routes/studentRoutes')
const enrollmentRoutes = require('./routes/enrollmentRoutes')
const quizRoutes = require('./routes/quizRoutes')
const trackingRoutes = require('./routes/trackingRoutes')

const app = express()

app.use(
  cors({
    origin(origin, callback) {
      return callback(null, true)
    },
    credentials: true,
    methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE', 'OPTIONS']
  })
)

app.set('trust proxy', 1)
app.use(express.json({ limit: '50mb' }))
app.use(express.urlencoded({ extended: true, limit: '50mb' }))

const sessionSecret = process.env.SESSION_SECRET || 'default_secret'
app.use(session({
  secret: sessionSecret,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    maxAge: 1000 * 60 * 60 * 24 * 7
  }
}))

app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Pastoral Learning Dashboard Backend API' })
})

app.use('/api/users', userRoutes)
app.use('/api/courses', courseRoutes)
app.use('/api/materials', materialRoutes)
app.use('/api/students', studentRoutes)
app.use('/api/enrollments', enrollmentRoutes)
app.use('/api/quizzes', quizRoutes)
app.use('/api/tracking', trackingRoutes)

app.use(notFound)
app.use(errorHandler)

const port = process.env.PORT || 5000
app.listen(port, () => {
  console.log(`Server running on port ${port}`)
})
