import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { format } from 'date-fns'

const DietLog = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    breakfast: '',
    lunch: '',
    dinner: '',
    deviation: 'no',
    notes: '',
  })
  const [images, setImages] = useState<{ [key: string]: File[] }>({
    breakfast: [],
    lunch: [],
    dinner: [],
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleImageUpload = (meal: string, e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files)
      setImages({
        ...images,
        [meal]: [...images[meal], ...files],
      })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // In real app, send to backend API
    console.log('Diet log:', formData, images)
    alert('Diet log submitted successfully!')
    navigate('/app/member/dashboard')
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h1 className="text-3xl font-bold mb-2 text-gray-800">Diet Daily Log</h1>
        <p className="text-gray-600 mb-6">Date: {format(new Date(), 'MMMM d, yyyy')}</p>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="border-b pb-6">
            <label className="block text-lg font-semibold text-gray-700 mb-3">
              Breakfast
            </label>
            <textarea
              name="breakfast"
              value={formData.breakfast}
              onChange={handleChange}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent mb-2"
              placeholder="Describe your breakfast..."
            />
            <div className="flex items-center gap-2">
              <label className="cursor-pointer bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg text-sm font-medium">
                📷 Upload
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => handleImageUpload('breakfast', e)}
                  className="hidden"
                />
              </label>
              {images.breakfast.length > 0 && (
                <span className="text-sm text-gray-600">{images.breakfast.length} image(s) selected</span>
              )}
            </div>
          </div>

          <div className="border-b pb-6">
            <label className="block text-lg font-semibold text-gray-700 mb-3">
              Lunch
            </label>
            <textarea
              name="lunch"
              value={formData.lunch}
              onChange={handleChange}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent mb-2"
              placeholder="Describe your lunch..."
            />
            <div className="flex items-center gap-2">
              <label className="cursor-pointer bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg text-sm font-medium">
                📷 Upload
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => handleImageUpload('lunch', e)}
                  className="hidden"
                />
              </label>
              {images.lunch.length > 0 && (
                <span className="text-sm text-gray-600">{images.lunch.length} image(s) selected</span>
              )}
            </div>
          </div>

          <div className="border-b pb-6">
            <label className="block text-lg font-semibold text-gray-700 mb-3">
              Dinner
            </label>
            <textarea
              name="dinner"
              value={formData.dinner}
              onChange={handleChange}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent mb-2"
              placeholder="Describe your dinner..."
            />
            <div className="flex items-center gap-2">
              <label className="cursor-pointer bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg text-sm font-medium">
                📷 Upload
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => handleImageUpload('dinner', e)}
                  className="hidden"
                />
              </label>
              {images.dinner.length > 0 && (
                <span className="text-sm text-gray-600">{images.dinner.length} image(s) selected</span>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Deviation Today?
            </label>
            <select
              name="deviation"
              value={formData.deviation}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-blue focus:border-brand-blue transition-all font-medium"
            >
              <option value="no">No</option>
              <option value="yes">Yes</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Notes
            </label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-blue focus:border-brand-blue transition-all font-medium"
              placeholder="Any additional notes..."
            />
          </div>

          <button
            type="submit"
            className="w-full bg-primary-600 text-white py-3 px-6 rounded-lg hover:bg-primary-700 transition-colors font-medium text-lg"
          >
            Submit Diet Log
          </button>
        </form>
      </div>
    </div>
  )
}

export default DietLog

