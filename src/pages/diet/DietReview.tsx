import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

const DietReview = () => {
  const { memberId } = useParams<{ memberId: string }>()
  const navigate = useNavigate()
  const [member, setMember] = useState<{ name: string } | null>(null)
  const [dietLog, setDietLog] = useState({
    deviation: true,
    imageCount: 2,
  })
  const [review, setReview] = useState({
    nutritionScore: 7,
    comments: '',
  })

  useEffect(() => {
    // In real app, fetch member and diet log data from API
    setMember({ name: 'Rina' })
  }, [memberId])

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setReview({
      ...review,
      [e.target.name]: e.target.value,
    })
  }

  const handleScoreChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setReview({
      ...review,
      nutritionScore: parseInt(e.target.value),
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // In real app, send to backend API
    console.log('Diet review:', review)
    alert('Nutrition review saved successfully!')
    navigate('/app/diet/dashboard')
  }

  if (!member) {
    return <div>Loading...</div>
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">Diet Review</h1>
        
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <h2 className="text-xl font-semibold text-gray-700">Member: {member.name}</h2>
        </div>

        <div className="mb-6">
          <div className="bg-gray-50 p-4 rounded-lg space-y-3">
            <div>
              <span className="font-medium text-gray-700">Deviation: </span>
              {dietLog.deviation ? (
                <span className="px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800">
                  YES
                </span>
              ) : (
                <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                  No
                </span>
              )}
            </div>
            <div>
              <span className="font-medium text-gray-700">Meal Photos: </span>
              <div className="flex gap-2 mt-2">
                {Array.from({ length: dietLog.imageCount }).map((_, index) => (
                  <div
                    key={index}
                    className="w-20 h-20 bg-gray-200 rounded-lg flex items-center justify-center text-2xl"
                  >
                    📷
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nutrition Score (1–10): {review.nutritionScore}
            </label>
            <input
              type="range"
              min="1"
              max="10"
              value={review.nutritionScore}
              onChange={handleScoreChange}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>Poor</span>
              <span>Excellent</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Comments:
            </label>
            <textarea
              name="comments"
              value={review.comments}
              onChange={handleChange}
              rows={6}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Enter your nutrition review comments..."
            />
          </div>

          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => navigate('/app/diet/dashboard')}
              className="flex-1 bg-gray-200 text-gray-700 py-3 px-6 rounded-lg hover:bg-gray-300 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-primary-600 text-white py-3 px-6 rounded-lg hover:bg-primary-700 transition-colors font-medium"
            >
              Save Nutrition Review
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default DietReview

