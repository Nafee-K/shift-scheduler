export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const
export type Day = (typeof DAYS)[number]

export type DayHours = { isOpen: boolean; open: string; close: string }
export type StoreHours = Record<Day, DayHours>

const standard: DayHours = { isOpen: true, open: '09:00', close: '21:00' }

export const DEFAULT_HOURS: StoreHours = {
    Mon: standard, Tue: standard, Wed: standard, Thu: standard,
    Fri: standard, Sat: standard, Sun: standard,
}
