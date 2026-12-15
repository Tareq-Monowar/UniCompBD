
export const formatDate = (value, fallback = 'Not specified') => {
    if (!value) return fallback

    const date = String(value).slice(0, 10)
    const parts = date.split('-')

    if (parts.length !== 3) return fallback

    const [year, month, day] = parts

    if (!year || !month || !day) return fallback

    return `${day}/${month}/${year}`
}

export const getDateString = (value) => {
    if (!value) return ''

    // PostgreSQL DATE should arrive as YYYY-MM-DD string.
    // Do not convert date-only values into JavaScript Date objects.
    return String(value).slice(0, 10)
}
