import { useState } from 'react'

const AdminCreateMember = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    trainer: '',
    dietExpert: '',
    fitnessExpert: '',
    programStartDate: '',
  })

  // Mock data - in real app, fetch from API
  const trainers = ['John Trainer', 'Sarah Coach', 'Mike Fitness']
  const dietExperts = ['Dr. Emily Nutrition', 'Dr. James Diet', 'Dr. Lisa Health']
  const fitnessExperts = ['Alex Strength', 'Maria Cardio', 'David Flexibility']

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // In real app, send to backend API
    console.log('Creating member:', formData)
    
    // Simulate API call
    const credentials = {
      email: formData.email,
      password: 'TempPassword123!', // In real app, generate secure password
    }
    
    // In real app, send credentials via email
    alert(`Member created! Login credentials sent to ${formData.email}\nEmail: ${credentials.email}\nPassword: ${credentials.password}`)
    
    // Reset form
    setFormData({
      fullName: '',
      phoneNumber: '',
      email: '',
      trainer: '',
      dietExpert: '',
      fitnessExpert: '',
      programStartDate: '',
    })
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">Add New Member (CRM/Admin Only)</h1>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Full Name
            </label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Enter full name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Enter phone number"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email ID
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Enter email address"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Assign Trainer
            </label>
            <select
              name="trainer"
              value={formData.trainer}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="">Select Trainer</option>
              {trainers.map((trainer) => (
                <option key={trainer} value={trainer}>
                  {trainer}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Assign Diet Expert
            </label>
            <select
              name="dietExpert"
              value={formData.dietExpert}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="">Select Diet Expert</option>
              {dietExperts.map((expert) => (
                <option key={expert} value={expert}>
                  {expert}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Assign Fitness Expert
            </label>
            <select
              name="fitnessExpert"
              value={formData.fitnessExpert}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="">Select Fitness Expert</option>
              {fitnessExperts.map((expert) => (
                <option key={expert} value={expert}>
                  {expert}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Program Start Date
            </label>
            <input
              type="date"
              name="programStartDate"
              value={formData.programStartDate}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-primary-600 text-white py-3 px-6 rounded-lg hover:bg-primary-700 transition-colors font-medium text-lg"
          >
            Create Member
          </button>
        </form>

        <p className="mt-4 text-sm text-gray-600 text-center">
          After creation, login credentials will be sent to the member's email.
        </p>
      </div>
    </div>
  )
}

export default AdminCreateMember

