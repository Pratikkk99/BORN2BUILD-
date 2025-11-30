import express from 'express'
import cors from 'cors'

const app = express()
const PORT = 5000

app.use(cors())
app.use(express.json())

// Mock data storage (in real app, use database)
let members = []
let dietLogs = []
let workoutLogs = []
let reviews = []

// Admin routes
app.post('/api/members', (req, res) => {
  const member = {
    id: Date.now().toString(),
    ...req.body,
    createdAt: new Date().toISOString(),
  }
  members.push(member)
  res.json({ success: true, member, credentials: { email: member.email, password: 'TempPassword123!' } })
})

// Member routes
app.post('/api/member/onboarding', (req, res) => {
  res.json({ success: true, message: 'Onboarding completed' })
})

app.post('/api/member/diet-log', (req, res) => {
  const log = {
    id: Date.now().toString(),
    ...req.body,
    date: new Date().toISOString(),
  }
  dietLogs.push(log)
  res.json({ success: true, log })
})

app.post('/api/member/workout-log', (req, res) => {
  const log = {
    id: Date.now().toString(),
    ...req.body,
    date: new Date().toISOString(),
  }
  workoutLogs.push(log)
  res.json({ success: true, log })
})

app.get('/api/member/progress', (req, res) => {
  res.json({
    success: true,
    weightData: [],
    adherenceData: [],
    energyData: [],
    checkInData: [],
  })
})

// Trainer routes
app.get('/api/trainer/members', (req, res) => {
  res.json({ success: true, members })
})

app.post('/api/trainer/review', (req, res) => {
  const review = {
    id: Date.now().toString(),
    ...req.body,
    createdAt: new Date().toISOString(),
  }
  reviews.push(review)
  res.json({ success: true, review })
})

// Diet Expert routes
app.get('/api/diet/pending', (req, res) => {
  res.json({ success: true, logs: dietLogs.filter(log => !log.reviewed) })
})

app.post('/api/diet/review', (req, res) => {
  const review = {
    id: Date.now().toString(),
    ...req.body,
    createdAt: new Date().toISOString(),
  }
  reviews.push(review)
  res.json({ success: true, review })
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})

