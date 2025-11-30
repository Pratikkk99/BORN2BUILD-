import { useState } from 'react'
import { Link } from 'react-router-dom'

interface DietLog {
  memberId: string
  memberName: string
  date: string
  deviation: boolean
  imageCount: number
}

const DietExpertDashboard = () => {
  // Mock data - in real app, fetch from API
  const [pendingReviews] = useState(10)
  const [dietLogs] = useState<DietLog[]>([
    { memberId: '1', memberName: 'Amit', date: '23 Feb', deviation: false, imageCount: 3 },
    { memberId: '2', memberName: 'Rina', date: '23 Feb', deviation: true, imageCount: 2 },
    { memberId: '3', memberName: 'Rohit', date: '22 Feb', deviation: false, imageCount: 4 },
    { memberId: '4', memberName: 'Priya', date: '22 Feb', deviation: true, imageCount: 1 },
  ])

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg shadow-lg p-6 text-white">
        <h1 className="text-3xl font-bold mb-2">Diet Expert Dashboard</h1>
        <p className="text-green-100 text-lg">Pending Diet Reviews = {pendingReviews}</p>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800">Pending Reviews</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Member
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Deviation
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Images
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {dietLogs.map((log) => (
                <tr key={log.memberId} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {log.memberName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {log.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {log.deviation ? (
                      <span className="px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800">
                        YES⚠
                      </span>
                    ) : (
                      <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                        No
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {log.imageCount} image{log.imageCount !== 1 ? 's' : ''}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <Link
                      to={`/app/diet/review/${log.memberId}`}
                      className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors font-medium inline-block"
                    >
                      Review
                    </Link>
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

export default DietExpertDashboard

