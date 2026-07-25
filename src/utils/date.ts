export function formatDateAndHour(datetime: string) {
    const new_datetime = new Date(datetime).toLocaleString('pt-BR').split(',')
    const date = new_datetime[0]
    const hour = new_datetime[1]
    return { date, hour }
}

export function formatDate(datetime: string) {
    return formatDateAndHour(datetime).date
}

export function formatHour(datetime: string) {
    return formatDateAndHour(datetime).hour
}

export function isToday(datetime: string) {
    const today = new Date()
    const date = new Date(datetime)

    return date === today
}