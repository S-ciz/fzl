import { Calendar, Clock, Car, Truck, MoreVertical } from 'lucide-react'
import { useState } from 'react'
import Card from '../ui/Card'

export default function SessionCard({ session, onReschedule }) {
  const [showMenu, setShowMenu] = useState(false)

  const statusColors = {
    upcoming: 'bg-green-100 text-green-700',
    completed: 'bg-gray-100 text-gray-600',
    cancelled: 'bg-red-100 text-red-700'
  }

  const statusLabels = {
    upcoming: 'Upcoming',
    completed: 'Completed',
    cancelled: 'Cancelled'
  }

  const formatDate = (dateStr) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-ZA', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
  }

  const formatTime = (timeStr) => {
    const [hours, minutes] = timeStr.split(':')
    const hour = parseInt(hours)
    const ampm = hour >= 12 ? 'PM' : 'AM'
    const hour12 = hour % 12 || 12
    return `${hour12}:${minutes} ${ampm}`
  }

  return (
    <Card className="relative" hover>
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        {/* Icon */}
        <div className={`
          w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0
          ${session.lessonType === 'Code 08' ? 'bg-blue-100' : 'bg-orange-100'}
        `}>
          {session.lessonType === 'Code 08' ? (
            <Car className={`w-6 h-6 ${session.lessonType === 'Code 08' ? 'text-blue-600' : 'text-orange-600'}`} />
          ) : (
            <Truck className="w-6 h-6 text-orange-600" />
          )}
        </div>

        {/* Details */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-semibold text-gray-900">
                {session.lessonType} Driving Lesson
              </h3>
              <p className="text-sm text-gray-500">
                {session.hours} hour{session.hours > 1 ? 's' : ''} session
              </p>
            </div>
            <span className={`
              px-2.5 py-1 rounded-full text-xs font-medium
              ${statusColors[session.status]}
            `}>
              {statusLabels[session.status]}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-gray-600">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-gray-400" />
              <span>{formatDate(session.date)}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-gray-400" />
              <span>{formatTime(session.time)}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        {session.status === 'upcoming' && (
          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <MoreVertical className="w-5 h-5 text-gray-500" />
            </button>

            {showMenu && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setShowMenu(false)}
                />
                <div className="absolute right-0 top-full mt-1 w-40 bg-white rounded-lg shadow-lg border z-20">
                  <button
                    onClick={() => {
                      setShowMenu(false)
                      onReschedule(session)
                    }}
                    className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 rounded-lg"
                  >
                    Reschedule
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </Card>
  )
}
