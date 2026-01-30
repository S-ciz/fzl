import { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './AuthContext'

const BookingContext = createContext(null)

export function BookingProvider({ children }) {
  const { user } = useAuth()
  const [bookings, setBookings] = useState([])

  useEffect(() => {
    // Load bookings for current user
    if (user) {
      const allBookings = JSON.parse(localStorage.getItem('kzl_bookings') || '[]')
      const userBookings = allBookings.filter(b => b.userId === user.id)
      setBookings(userBookings)
    } else {
      setBookings([])
    }
  }, [user])

  const addBooking = (bookingData) => {
    if (!user) return { success: false, error: 'Not authenticated' }

    const newBooking = {
      id: Date.now().toString(),
      userId: user.id,
      ...bookingData,
      status: 'upcoming',
      createdAt: new Date().toISOString()
    }

    const allBookings = JSON.parse(localStorage.getItem('kzl_bookings') || '[]')
    allBookings.push(newBooking)
    localStorage.setItem('kzl_bookings', JSON.stringify(allBookings))

    setBookings(prev => [...prev, newBooking])
    return { success: true, booking: newBooking }
  }

  const updateBooking = (bookingId, updates) => {
    if (!user) return { success: false, error: 'Not authenticated' }

    const allBookings = JSON.parse(localStorage.getItem('kzl_bookings') || '[]')
    const bookingIndex = allBookings.findIndex(b => b.id === bookingId && b.userId === user.id)

    if (bookingIndex === -1) {
      return { success: false, error: 'Booking not found' }
    }

    allBookings[bookingIndex] = { ...allBookings[bookingIndex], ...updates }
    localStorage.setItem('kzl_bookings', JSON.stringify(allBookings))

    setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, ...updates } : b))
    return { success: true }
  }

  const cancelBooking = (bookingId) => {
    return updateBooking(bookingId, { status: 'cancelled' })
  }

  // Update booking statuses based on date
  const getProcessedBookings = () => {
    const now = new Date()
    return bookings.map(booking => {
      const bookingDate = new Date(`${booking.date}T${booking.time}`)
      if (booking.status === 'upcoming' && bookingDate < now) {
        return { ...booking, status: 'completed' }
      }
      return booking
    })
  }

  const upcomingBookings = getProcessedBookings().filter(b => b.status === 'upcoming')
  const completedBookings = getProcessedBookings().filter(b => b.status === 'completed')

  return (
    <BookingContext.Provider value={{
      bookings: getProcessedBookings(),
      upcomingBookings,
      completedBookings,
      addBooking,
      updateBooking,
      cancelBooking
    }}>
      {children}
    </BookingContext.Provider>
  )
}

export function useBookings() {
  const context = useContext(BookingContext)
  if (!context) {
    throw new Error('useBookings must be used within a BookingProvider')
  }
  return context
}
