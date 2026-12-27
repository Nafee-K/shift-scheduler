import { DAYS, type Day, type DayHours, type StoreHours } from './schedule'

type Props = {
    hours: StoreHours
    onChange: (day: Day, dayHours: DayHours) => void
}

function StoreHoursForm({ hours, onChange }: Props) {
    return(
        <section>
            <h2>Store Hours</h2>
            {DAYS.map((day) => {
                const { isOpen, open, close } = hours[day]
                return (
                    <div key={day}>
                        <label>
                            <input type="checkbox" checked={isOpen}
                                onChange={(e) => onChange(day, { ...hours[day], isOpen: e.target.checked })} />
                            {day}
                        </label>
                        {isOpen && (
                            <>
                                <input type="time" aria-label={`${day} opening`} value={open}
                                    onChange={(e) => onChange(day, { ...hours[day], open: e.target.value })} />
                                <input type="time" aria-label={`${day} closing`} value={close}
                                    onChange={(e) => onChange(day, { ...hours[day], close: e.target.value })} />
                                {close <= open && <span> Closing must be after opening</span>}
                            </>
                        )}
                    </div>
                )
            })}
        </section>
    )
}

export default StoreHoursForm
