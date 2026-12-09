
import { createContext, useContext, useEffect, useState } from 'react'

const BookmarkContext = createContext(null)

function BookmarkProvider({ children }) {
  const [savedEventIds, setSavedEventIds] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem('savedEventIds') || '[]'
      )

      return Array.isArray(saved) ? saved.map(String) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(
      'savedEventIds',
      JSON.stringify(savedEventIds)
    )
  }, [savedEventIds])

  const isSaved = (eventId) => {
    return savedEventIds.includes(String(eventId))
  }

  const toggleBookmark = (eventId) => {
    const id = String(eventId)

    setSavedEventIds((previous) => {
      if (previous.includes(id)) {
        return previous.filter((savedId) => savedId !== id)
      }

      return [...previous, id]
    })
  }

  const removeBookmark = (eventId) => {
    const id = String(eventId)

    setSavedEventIds((previous) =>
      previous.filter((savedId) => savedId !== id)
    )
  }

  return (
    <BookmarkContext.Provider
      value={{
        savedEventIds,
        isSaved,
        toggleBookmark,
        removeBookmark,
      }}
    >
      {children}
    </BookmarkContext.Provider>
  )
}

export function useBookmark() {
  const context = useContext(BookmarkContext)

  if (!context) {
    throw new Error(
      'useBookmark must be used inside BookmarkProvider'
    )
  }

  return context
}

export default BookmarkProvider
