import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

const TrainerReview = () => {
  const { memberId } = useParams<{ memberId: string }>()
  const navigate = useNavigate()
  const [member, setMember] = useState<{ name: string } | null>(null)
  const [workoutLog, setWorkoutLog] = useState({
    energyLevel: 6,
    injury: 'No',
    workoutCompleted: 'Full',
  })
  const [review, setReview] = useState({
    comments: '',
    recommendations: '',
  })

  useEffect(() => {
    // In real app, fetch member and workout log data from API
    setMember({ name: 'Rina' })
  }, [memberId])

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setReview({
      ...review,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // In real app, send to backend API
    console.log('Trainer review:', review)
    alert('Review submitted successfully!')
    navigate('/app/trainer/dashboard')
  }

  if (!member) {
    return <div>Loading...</div>
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">Trainer Review</h1>
        
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <h2 className="text-xl font-semibold text-gray-700">Member: {member.name}</h2>
        </div>

        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-3 text-gray-700">Workout Log → <span className="text-primary-600 cursor-pointer">Open</span></h3>
          
          <div className="bg-gray-50 p-4 rounded-lg space-y-3">
            <div>
              <span className="font-medium text-gray-700">Energy Level: </span>
              <span className="text-primary-600 font-bold">{workoutLog.energyLevel}/10</span>
            </div>
            <div>
              <span className="font-medium text-gray-700">Injury: </span>
              <span className="text-gray-600">{workoutLog.injury}</span>
            </div>
            <div>
              <span className="font-medium text-gray-700">Workout Completed: </span>
              <span className="text-gray-600">{workoutLog.workoutCompleted}</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Trainer Comments:
            </label>
            <textarea
              name="comments"
              value={review.comments}
              onChange={handleChange}
              rows={5}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Enter your comments about the workout..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Recommendations:
            </label>
            <textarea
              name="recommendations"
              value={review.recommendations}
              onChange={handleChange}
              rows={5}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Enter recommendations for improvement..."
            />
          </div>

          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => navigate('/app/trainer/dashboard')}
              className="flex-1 bg-gray-200 text-gray-700 py-3 px-6 rounded-lg hover:bg-gray-300 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-primary-600 text-white py-3 px-6 rounded-lg hover:bg-primary-700 transition-colors font-medium"
            >
              Submit Trainer Review
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default TrainerReview

