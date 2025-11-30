import { useState } from 'react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const ViewProgress = () => {
  // Mock data - in real app, fetch from API
  const weightData = [
    { week: 'Week 1', weight: 85 },
    { week: 'Week 2', weight: 84.5 },
    { week: 'Week 3', weight: 84 },
    { week: 'Week 4', weight: 83.2 },
    { week: 'Week 5', weight: 82.8 },
    { week: 'Week 6', weight: 82.5 },
    { week: 'Week 7', weight: 82 },
    { week: 'Week 8', weight: 81.5 },
  ]

  const adherenceData = [
    { week: 'Week 1', diet: 85, workout: 80 },
    { week: 'Week 2', diet: 90, workout: 85 },
    { week: 'Week 3', diet: 88, workout: 90 },
    { week: 'Week 4', diet: 92, workout: 88 },
    { week: 'Week 5', diet: 95, workout: 92 },
    { week: 'Week 6', diet: 93, workout: 95 },
    { week: 'Week 7', diet: 96, workout: 93 },
    { week: 'Week 8', diet: 98, workout: 96 },
  ]

  const energyData = [
    { week: 'Week 1', energy: 6 },
    { week: 'Week 2', energy: 7 },
    { week: 'Week 3', energy: 7.5 },
    { week: 'Week 4', energy: 8 },
    { week: 'Week 5', energy: 8.5 },
    { week: 'Week 6', energy: 8.5 },
    { week: 'Week 7', energy: 9 },
    { week: 'Week 8', energy: 9 },
  ]

  const checkInData = [
    { week: 'Week 1', date: '2024-01-15', status: 'Completed', notes: 'Feeling good' },
    { week: 'Week 2', date: '2024-01-22', status: 'Completed', notes: 'Great progress' },
    { week: 'Week 3', date: '2024-01-29', status: 'Completed', notes: 'On track' },
    { week: 'Week 4', date: '2024-02-05', status: 'Completed', notes: 'Excellent' },
    { week: 'Week 5', date: '2024-02-12', status: 'Pending', notes: '-' },
  ]

  const handleDownloadPDF = () => {
    alert('PDF download functionality - to be implemented')
  }

  const handleExportCSV = () => {
    alert('CSV export functionality - to be implemented')
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">View My Progress</h1>
        <div className="flex gap-3">
          <button
            onClick={handleDownloadPDF}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors font-medium"
          >
            Download PDF
          </button>
          <button
            onClick={handleExportCSV}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium"
          >
            Export CSV
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">📈 Weight Trend (8 weeks)</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={weightData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="week" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="weight" stroke="#0054a6" strokeWidth={2} name="Weight (kg)" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">🔥 Diet Adherence % vs Workout Success %</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={adherenceData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="week" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="diet" fill="#10b981" name="Diet Adherence %" />
            <Bar dataKey="workout" fill="#3b82f6" name="Workout Success %" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">📉 Energy Levels Over Time</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={energyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="week" />
            <YAxis domain={[0, 10]} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="energy" stroke="#f59e0b" strokeWidth={2} name="Energy Level" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">Weekly Check-in Summary</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Week
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Notes
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {checkInData.map((checkIn, index) => (
                <tr key={index}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {checkIn.week}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {checkIn.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {checkIn.status === 'Completed' ? (
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                        Completed
                      </span>
                    ) : (
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                        Pending
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {checkIn.notes}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default ViewProgress

