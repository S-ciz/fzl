import { useState } from 'react'
import { Calendar, Search } from 'lucide-react'
import { useBookings } from '../../context/BookingContext'
import { timeSlots } from '../../data/services'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import Input from '../../components/ui/Input'
import SessionCard from '../../components/dashboard/SessionCard'

export default function MySessions() {
  const { bookings, upcomingBookings, completedBookings, updateBooking } = useBookings()
  const [activeTab, setActiveTab] = useState('all')
  const [rescheduleModal, setRescheduleModal] = useState(false)
  const [selectedSession, setSelectedSession] = useState(null)
  const [rescheduleData, setRescheduleData] = useState({ date: '', time: '' })
  const [rescheduleError, setRescheduleError] = useState('')

  const tabs = [
    { id: 'all', label: 'All Sessions', count: bookings.length },
    { id: 'upcoming', label: 'Upcoming', count: upcomingBookings.length },
    { id: 'completed', label: 'Completed', count: completedBookings.length }
  ]

  const getFilteredSessions = () => {
    switch (activeTab) {
      case 'upcoming':
        return upcomingBookings
      case 'completed':
        return completedBookings
      default:
        return bookings
    }
  }

  const filteredSessions = getFilteredSessions()
    .sort((a, b) => new Date(`${b.date}T${b.time}`) - new Date(`${a.date}T${a.time}`))

  const handleReschedule = (session) => {
    setSelectedSession(session)
    setRescheduleData({ date: session.date, time: session.time })
    setRescheduleError('')
    setRescheduleModal(true)
  }

  const handleRescheduleSubmit = (e) => {
    e.preventDefault()
    setRescheduleError('')

    if (!rescheduleData.date || !rescheduleData.time) {
      setRescheduleError('Please select both date and time')
      return
    }

    const result = updateBooking(selectedSession.id, {
      date: rescheduleData.date,
      time: rescheduleData.time
    })

    if (result.success) {
      setRescheduleModal(false)
      setSelectedSession(null)
    } else {
      setRescheduleError(result.error)
    }
  }

  // Get minimum date (tomorrow)
  const getMinDate = () => {
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    return tomorrow.toISOString().split('T')[0]
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
          My Sessions
        </h1>
        <p className="text-gray-600 mt-1">
          View and manage your driving sessions
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              px-4 py-2 rounded-lg font-medium text-sm transition-all
              ${activeTab === tab.id
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }
            `}
          >
            {tab.label}
            <span className={`
              ml-2 px-2 py-0.5 rounded-full text-xs
              ${activeTab === tab.id
                ? 'bg-primary-500 text-white'
                : 'bg-gray-200 text-gray-600'
              }
            `}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Sessions List */}
      {filteredSessions.length > 0 ? (
        <div className="space-y-4">
          {filteredSessions.map((session) => (
            <SessionCard
              key={session.id}
              session={session}
              onReschedule={handleReschedule}
            />
          ))}
        </div>
      ) : (
        <Card className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Calendar className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            No Sessions Found
          </h3>
          <p className="text-gray-600 mb-4">
            {activeTab === 'upcoming'
              ? "You don't have any upcoming sessions."
              : activeTab === 'completed'
              ? "You haven't completed any sessions yet."
              : "You haven't booked any sessions yet."
            }
          </p>
          {activeTab !== 'completed' && (
            <Button onClick={() => window.location.href = '/dashboard/book-session'}>
              Book a Session
            </Button>
          )}
        </Card>
      )}

      {/* Reschedule Modal */}
      <Modal
        isOpen={rescheduleModal}
        onClose={() => setRescheduleModal(false)}
        title="Reschedule Session"
      >
        {selectedSession && (
          <form onSubmit={handleRescheduleSubmit} className="space-y-4">
            {rescheduleError && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {rescheduleError}
              </div>
            )}

            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-500">Current booking</p>
              <p className="font-medium text-gray-900">
                {selectedSession.lessonType} - {selectedSession.hours} hour{selectedSession.hours > 1 ? 's' : ''}
              </p>
            </div>

            <Input
              label="New Date"
              type="date"
              value={rescheduleData.date}
              onChange={(e) => setRescheduleData(prev => ({ ...prev, date: e.target.value }))}
              min={getMinDate()}
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                New Time
              </label>
              <select
                value={rescheduleData.time}
                onChange={(e) => setRescheduleData(prev => ({ ...prev, time: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 bg-white
                  focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="">Select a time</option>
                {timeSlots.map((time) => (
                  <option key={time} value={time}>
                    {time}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="secondary"
                className="flex-1"
                onClick={() => setRescheduleModal(false)}
              >
                Cancel
              </Button>
              <Button type="submit" className="flex-1">
                Confirm Reschedule
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  )
}
