import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { format } from 'date-fns'

const WorkoutLog = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    workoutCompleted: '',
    energyLevel: 5,
    injuryNotes: '',
  })
  const [mediaFiles, setMediaFiles] = useState<File[]>([])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleEnergyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      energyLevel: parseInt(e.target.value),
    })
  }

  const handleMediaUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files)
      setMediaFiles([...mediaFiles, ...files])
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // In real app, send to backend API
    console.log('Workout log:', formData, mediaFiles)
    alert('Workout log submitted successfully!')
    navigate('/app/member/dashboard')
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h1 className="text-3xl font-bold mb-2 text-gray-800">Workout Daily Log</h1>
        <p className="text-gray-600 mb-6">Date: {format(new Date(), 'MMMM d, yyyy')}</p>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Workout Completed?
            </label>
            <select
              name="workoutCompleted"
              value={formData.workoutCompleted}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="">Select status</option>
              <option value="full">Full</option>
              <option value="partial">Partial</option>
              <option value="missed">Missed</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Energy Level: {formData.energyLevel}/10
            </label>
            <input
              type="range"
              name="energyLevel"
              min="1"
              max="10"
              value={formData.energyLevel}
              onChange={handleEnergyChange}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>Low</span>
              <span>High</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Injury Notes (optional)
            </label>
            <textarea
              name="injuryNotes"
              value={formData.injuryNotes}
              onChange={handleChange}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Describe any injuries or concerns..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Upload Video/Pic
            </label>
            <label className="cursor-pointer inline-block bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg text-sm font-medium">
              📎 Upload Media
              <input
                type="file"
                accept="image/*,video/*"
                multiple
                onChange={handleMediaUpload}
                className="hidden"
              />
            </label>
            {mediaFiles.length > 0 && (
              <span className="ml-3 text-sm text-gray-600">{mediaFiles.length} file(s) selected</span>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-primary-600 text-white py-3 px-6 rounded-lg hover:bg-primary-700 transition-colors font-medium text-lg"
          >
            Submit Workout Log
          </button>
        </form>
      </div>
    </div>
  )
}

export default WorkoutLog

