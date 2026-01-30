import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Calendar, Clock, Car, Truck, CheckCircle } from 'lucide-react'
import { useBookings } from '../../context/BookingContext'
import { lessonTypes, timeSlots } from '../../data/services'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'

export default function BookSession() {
  const navigate = useNavigate()
  const { addBooking } = useBookings()

  const [formData, setFormData] = useState({
    date: '',
    time: '',
    hours: 1,
    lessonType: 'Code 08'
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const selectedLesson = lessonTypes.find(l => l.value === formData.lessonType)
  const totalPrice = selectedLesson ? selectedLesson.pricePerHour * formData.hours : 0

  // Get minimum date (tomorrow)
  const getMinDate = () => {
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    return tomorrow.toISOString().split('T')[0]
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'hours' ? parseInt(value) || 1 : value
    }))
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    // Validation
    if (!formData.date) {
      setError('Please select a date')
      setIsLoading(false)
      return
    }

    if (!formData.time) {
      setError('Please select a time')
      setIsLoading(false)
      return
    }

    if (formData.hours < 1 || formData.hours > 8) {
      setError('Please select between 1 and 8 hours')
      setIsLoading(false)
      return
    }

    const result = addBooking(formData)

    if (result.success) {
      setSuccess(true)
      setTimeout(() => {
        navigate('/dashboard/my-sessions')
      }, 2000)
    } else {
      setError(result.error)
    }

    setIsLoading(false)
  }

  if (success) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="text-center py-12">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Session Booked!</h2>
          <p className="text-gray-600 mb-2">
            Your {formData.lessonType} driving lesson has been scheduled.
          </p>
          <p className="text-sm text-gray-500">
            Redirecting to your sessions...
          </p>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
          Book a Session
        </h1>
        <p className="text-gray-600 mt-1">
          Schedule your next driving lesson
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Form */}
        <div className="lg:col-span-2">
          <Card>
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Lesson Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Lesson Type
                </label>
                <div className="grid sm:grid-cols-2 gap-4">
                  {lessonTypes.map((lesson) => (
                    <button
                      key={lesson.value}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, lessonType: lesson.value }))}
                      className={`
                        p-4 rounded-xl border-2 text-left transition-all
                        ${formData.lessonType === lesson.value
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-gray-200 hover:border-gray-300'
                        }
                      `}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`
                          w-10 h-10 rounded-lg flex items-center justify-center
                          ${lesson.value === 'Code 08' ? 'bg-blue-100' : 'bg-orange-100'}
                        `}>
                          {lesson.value === 'Code 08' ? (
                            <Car className={`w-5 h-5 ${lesson.value === 'Code 08' ? 'text-blue-600' : 'text-orange-600'}`} />
                          ) : (
                            <Truck className="w-5 h-5 text-orange-600" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{lesson.value}</p>
                          <p className="text-sm text-gray-500">R{lesson.pricePerHour}/hour</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Date
                  </div>
                </label>
                <Input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  min={getMinDate()}
                />
              </div>

              {/* Time */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    Time
                  </div>
                </label>
                <select
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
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

              {/* Hours */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Number of Hours
                </label>
                <select
                  name="hours"
                  value={formData.hours}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 bg-white
                    focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((hour) => (
                    <option key={hour} value={hour}>
                      {hour} hour{hour > 1 ? 's' : ''}
                    </option>
                  ))}
                </select>
              </div>

              <Button
                type="submit"
                className="w-full"
                size="lg"
                disabled={isLoading}
              >
                {isLoading ? 'Booking...' : 'Book Session'}
              </Button>
            </form>
          </Card>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <h3 className="font-semibold text-gray-900 mb-4">Booking Summary</h3>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Lesson Type</span>
                <span className="font-medium">{formData.lessonType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Date</span>
                <span className="font-medium">
                  {formData.date || 'Not selected'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Time</span>
                <span className="font-medium">
                  {formData.time || 'Not selected'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Duration</span>
                <span className="font-medium">{formData.hours} hour{formData.hours > 1 ? 's' : ''}</span>
              </div>

              <div className="border-t pt-3 mt-3">
                <div className="flex justify-between">
                  <span className="text-gray-500">Rate</span>
                  <span className="font-medium">R{selectedLesson?.pricePerHour}/hour</span>
                </div>
              </div>

              <div className="border-t pt-3 mt-3">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-gray-900">Total</span>
                  <span className="text-2xl font-bold text-primary-600">
                    R{totalPrice.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
