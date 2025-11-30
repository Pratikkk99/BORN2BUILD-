import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import LandingPage from './pages/LandingPage'
import Login from './pages/Login'
import AdminCreateMember from './pages/admin/AdminCreateMember'
import MemberOnboarding from './pages/member/MemberOnboarding'
import MemberDashboard from './pages/member/MemberDashboard'
import DietLog from './pages/member/DietLog'
import WorkoutLog from './pages/member/WorkoutLog'
import ViewProgress from './pages/member/ViewProgress'
import TrainerDashboard from './pages/trainer/TrainerDashboard'
import TrainerReview from './pages/trainer/TrainerReview'
import DietExpertDashboard from './pages/diet/DietExpertDashboard'
import DietReview from './pages/diet/DietReview'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/app" element={<Layout />}>
          <Route path="admin/create-member" element={<AdminCreateMember />} />
          <Route path="member/onboarding" element={<MemberOnboarding />} />
          <Route path="member/dashboard" element={<MemberDashboard />} />
          <Route path="member/diet-log" element={<DietLog />} />
          <Route path="member/workout-log" element={<WorkoutLog />} />
          <Route path="member/progress" element={<ViewProgress />} />
          <Route path="trainer/dashboard" element={<TrainerDashboard />} />
          <Route path="trainer/review/:memberId" element={<TrainerReview />} />
          <Route path="diet/dashboard" element={<DietExpertDashboard />} />
          <Route path="diet/review/:memberId" element={<DietReview />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App

