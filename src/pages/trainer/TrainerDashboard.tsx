import { useState } from 'react'
import { Link } from 'react-router-dom'

interface Member {
  id: string
  name: string
  diet: boolean
  workout: boolean
  flags: string[]
}

const TrainerDashboard = () => {
  const [filter, setFilter] = useState<'today' | 'week' | 'missing'>('today')
  
  // Mock data - in real app, fetch from API
  const [members] = useState<Member[]>([
    { id: '1', name: 'Amit', diet: true, workout: false, flags: ['Low Energy'] },
    { id: '2', name: 'Rina', diet: false, workout: true, flags: ['Missed meals'] },
    { id: '3', name: 'Rohit', diet: true, workout: true, flags: ['Excellent'] },
    { id: '4', name: 'Priya', diet: false, workout: false, flags: ['Needs attention'] },
  ])

  const getFilteredMembers = () => {
    // In real app, filter based on API data
    return members
  }

  const getStatusIcon = (status: boolean) => {
    return status ? '✔' : '✖'
  }

  const getStatusColor = (status: boolean) => {
    return status ? 'text-green-600' : 'text-red-600'
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Trainer Dashboard</h1>
        <div className="flex gap-3">
          <button
            onClick={() => setFilter('today')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'today' ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Today
          </button>
          <button
            onClick={() => setFilter('week')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'week' ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Week
          </button>
          <button
            onClick={() => setFilter('missing')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'missing' ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Missing Only
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Member
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Diet
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Workout
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Flags
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {getFilteredMembers().map((member) => (
                <tr key={member.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {member.name}
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm font-bold text-lg ${getStatusColor(member.diet)}`}>
                    {getStatusIcon(member.diet)}
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm font-bold text-lg ${getStatusColor(member.workout)}`}>
                    {getStatusIcon(member.workout)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex flex-wrap gap-1">
                      {member.flags.map((flag, index) => (
                        <span
                          key={index}
                          className={`px-2 py-1 text-xs font-medium rounded-full ${
                            flag === 'Excellent'
                              ? 'bg-green-100 text-green-800'
                              : flag === 'Low Energy' || flag === 'Missed meals'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {flag}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <Link
                      to={`/app/trainer/review/${member.id}`}
                      className="text-primary-600 hover:text-primary-800 font-medium"
                    >
                      View Logs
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

export default TrainerDashboard

