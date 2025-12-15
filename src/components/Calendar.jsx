import { useEffect, useId, useMemo, useState } from 'react'
import {
  addDays,
  addMonths,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  isValid,
  parseISO,
  startOfDay,
  startOfMonth,
  startOfWeek,
  subDays,
  subMonths,
} from 'date-fns'

import { useTodoStore } from '../store/useTodoStore'

function safeParseISO(iso) {
  const d = parseISO(iso)
  return isValid(d) ? d : new Date()
}

function fmtDayKey(date) {
  return format(date, 'yyyy-MM-dd')
}

function fallbackColorFor(str) {
  let h = 0
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0
  const colors = ['blue', 'yellow', 'pink', 'teal', 'orange']
  return colors[h % colors.length]
}

export function Calendar() {
  const tasks = useTodoStore((s) => s.tasks)
  const projects = useTodoStore((s) => s.projects)
  const uiCal = useTodoStore((s) => s.ui.calendar)
  const setCalendarView = useTodoStore((s) => s.setCalendarView)
  const setCalendarFocusDate = useTodoStore((s) => s.setCalendarFocusDate)
  const addTask = useTodoStore((s) => s.addTask)

  const view = uiCal?.view || 'month'
  const focusDate = safeParseISO(uiCal?.focusDate || new Date().toISOString())

  const [isAddOpen, setIsAddOpen] = useState(false)
  const [prefillDue, setPrefillDue] = useState('')

  const projectColorById = useMemo(() => {
    const map = new Map()
    for (const p of projects) map.set(p.id, p.color || 'blue')
    return map
  }, [projects])

  function colorForTask(t) {
    const pid = t.projectId || 'none'
    if (pid !== 'none' && projectColorById.has(pid)) return projectColorById.get(pid)
    return fallbackColorFor(pid === 'none' ? t.id : pid)
  }

  const byDueDate = useMemo(() => {
    const map = new Map()
    const noDue = []
    for (const t of tasks) {
      if (!t.dueDate) {
        noDue.push(t)
        continue
      }
      const key = t.dueDate
      const arr = map.get(key) || []
      arr.push(t)
      map.set(key, arr)
    }
    for (const [k, arr] of map) {
      arr.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
      map.set(k, arr)
    }
    noDue.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
    return { map, noDue }
  }, [tasks])

  const headerTitle = useMemo(() => {
    if (view === 'day') return format(focusDate, 'd MMMM yyyy')
    if (view === 'week') {
      const start = startOfWeek(focusDate, { weekStartsOn: 1 })
      const end = endOfWeek(focusDate, { weekStartsOn: 1 })
      return `${format(start, 'd MMM')}–${format(end, 'd MMM yyyy')}`
    }
    return format(focusDate, 'MMMM yyyy')
  }, [focusDate, view])

  const monthDays = useMemo(() => {
    const start = startOfWeek(startOfMonth(focusDate), { weekStartsOn: 1 })
    const end = endOfWeek(endOfMonth(focusDate), { weekStartsOn: 1 })
    const days = []
    for (let d = start; d <= end; d = addDays(d, 1)) days.push(d)
    return days
  }, [focusDate])

  const weekDays = useMemo(() => {
    const start = startOfWeek(focusDate, { weekStartsOn: 1 })
    return Array.from({ length: 7 }, (_, i) => addDays(start, i))
  }, [focusDate])

  function openAddForDate(date) {
    setPrefillDue(fmtDayKey(date))
    setIsAddOpen(true)
  }

  function navPrev() {
    if (view === 'month') setCalendarFocusDate(subMonths(focusDate, 1).toISOString())
    else if (view === 'week') setCalendarFocusDate(subDays(focusDate, 7).toISOString())
    else setCalendarFocusDate(subDays(focusDate, 1).toISOString())
  }

  function navNext() {
    if (view === 'month') setCalendarFocusDate(addMonths(focusDate, 1).toISOString())
    else if (view === 'week') setCalendarFocusDate(addDays(focusDate, 7).toISOString())
    else setCalendarFocusDate(addDays(focusDate, 1).toISOString())
  }

  return (
    <div className="ds-calendar">
      <header className="ds-topbar">
        <div className="ds-topbar__left">
          <h1 className="ds-h1">{headerTitle}</h1>
          <div className="ds-segmented" aria-label="Calendar view mode">
            <button
              type="button"
              className="ds-segmented__button"
              aria-pressed={view === 'day'}
              onClick={() => setCalendarView('day')}
            >
              Day
            </button>
            <button
              type="button"
              className="ds-segmented__button"
              aria-pressed={view === 'week'}
              onClick={() => setCalendarView('week')}
            >
              Week
            </button>
            <button
              type="button"
              className="ds-segmented__button"
              aria-pressed={view === 'month'}
              onClick={() => setCalendarView('month')}
            >
              Month
            </button>
          </div>
        </div>

        <div className="ds-topbar__actions">
          <button
            type="button"
            className="ds-button"
            onClick={() => openAddForDate(focusDate)}
          >
            Add Task
          </button>
          <div className="ds-calendar-nav" aria-label="Calendar navigation">
            <button type="button" className="ds-icon-button" onClick={navPrev} aria-label="Previous">
              ‹
            </button>
            <button type="button" className="ds-icon-button" onClick={navNext} aria-label="Next">
              ›
            </button>
          </div>
        </div>
      </header>

      {view === 'month' ? (
        <MonthView
          days={monthDays}
          focusDate={focusDate}
          byDueDate={byDueDate.map}
          colorForTask={colorForTask}
          onPickDate={(d) => setCalendarFocusDate(startOfDay(d).toISOString())}
          onAdd={openAddForDate}
        />
      ) : view === 'week' ? (
        <WeekView
          days={weekDays}
          byDueDate={byDueDate.map}
          colorForTask={colorForTask}
          onPickDate={(d) => setCalendarFocusDate(startOfDay(d).toISOString())}
          onAdd={openAddForDate}
        />
      ) : (
        <DayView
          day={focusDate}
          tasks={byDueDate.map.get(fmtDayKey(focusDate)) || []}
          colorForTask={colorForTask}
          onAdd={() => openAddForDate(focusDate)}
        />
      )}

      <section className="ds-card ds-card--pad" style={{ marginTop: 12 }}>
        <h2 className="ds-h3">No due date</h2>
        {byDueDate.noDue.length === 0 ? (
          <div className="ds-muted">All tasks have due dates.</div>
        ) : (
          <div className="ds-calendar-nodue">
            {byDueDate.noDue.slice(0, 8).map((t) => (
              <div key={t.id} className="ds-calendar-pill">
                <span className={`ds-event ds-event--${colorForTask(t)}`} />
                <span className={t.completed ? 'ds-muted' : undefined}>{t.title}</span>
              </div>
            ))}
            {byDueDate.noDue.length > 8 ? (
              <div className="ds-muted">+ {byDueDate.noDue.length - 8} more</div>
            ) : null}
          </div>
        )}
      </section>

      {isAddOpen ? (
        <AddTaskModal
          defaultDueDate={prefillDue}
          projects={projects}
          onClose={() => setIsAddOpen(false)}
          onSubmit={(payload) => {
            addTask(payload)
            setIsAddOpen(false)
          }}
        />
      ) : null}
    </div>
  )
}

function MonthView({ days, focusDate, byDueDate, colorForTask, onPickDate, onAdd }) {
  const weekdayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  return (
    <section className="ds-card ds-card--pad" aria-label="Month calendar">
      <div className="ds-calendar-weekdays" aria-hidden="true">
        {weekdayNames.map((w) => (
          <div key={w} className="ds-calendar-weekday">
            {w}
          </div>
        ))}
      </div>
      <div className="ds-calendar-monthgrid">
        {days.map((d) => {
          const key = fmtDayKey(d)
          const items = byDueDate.get(key) || []
          const inMonth = isSameMonth(d, focusDate)
          const isToday = isSameDay(d, new Date())
          return (
            <button
              key={key}
              type="button"
              className={`ds-calendar-day ${inMonth ? '' : 'is-out'} ${isToday ? 'is-today' : ''}`}
              onClick={() => onPickDate(d)}
              onDoubleClick={() => onAdd(d)}
              aria-label={`${format(d, 'EEEE, d MMMM yyyy')}. ${items.length} tasks due.`}
            >
              <div className="ds-calendar-day__num">{format(d, 'd')}</div>
              <div className="ds-calendar-day__events" aria-hidden="true">
                {items.slice(0, 3).map((t) => (
                  <div key={t.id} className={`ds-eventbar ds-eventbar--${colorForTask(t)}`}>
                    {t.title}
                  </div>
                ))}
                {items.length > 3 ? (
                  <div className="ds-calendar-more">+{items.length - 3} more</div>
                ) : null}
              </div>
            </button>
          )
        })}
      </div>
      <div className="ds-muted ds-calendar-hint">
        Tip: double click a day to add a task due that day.
      </div>
    </section>
  )
}

function WeekView({ days, byDueDate, colorForTask, onPickDate, onAdd }) {
  return (
    <section className="ds-card ds-card--pad" aria-label="Week calendar">
      <div className="ds-calendar-weekgrid">
        {days.map((d) => {
          const key = fmtDayKey(d)
          const items = byDueDate.get(key) || []
          const isToday = isSameDay(d, new Date())
          return (
            <div key={key} className={`ds-weekcol ${isToday ? 'is-today' : ''}`}>
              <div className="ds-weekcol__head">
                <button
                  type="button"
                  className="ds-weekcol__date"
                  onClick={() => onPickDate(d)}
                  aria-label={`Go to ${format(d, 'EEEE, d MMMM')}`}
                >
                  <div className="ds-weekcol__dow">{format(d, 'EEE').toUpperCase()}</div>
                  <div className="ds-weekcol__num">{format(d, 'dd')}</div>
                </button>
                <button
                  type="button"
                  className="ds-icon-button"
                  onClick={() => onAdd(d)}
                  aria-label={`Add task on ${format(d, 'd MMM')}`}
                  title="Add task"
                >
                  +
                </button>
              </div>
              <div className="ds-weekcol__events">
                {items.length === 0 ? <div className="ds-muted ds-calendar-empty">—</div> : null}
                {items.map((t) => (
                  <div key={t.id} className={`ds-weekevent ds-weekevent--${colorForTask(t)}`}>
                    <div className="ds-weekevent__title">{t.title}</div>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

function DayView({ day, tasks, colorForTask, onAdd }) {
  return (
    <section className="ds-card ds-card--pad" aria-label="Day schedule">
      <div className="ds-dayhead">
        <div className="ds-h3">{format(day, 'EEEE')}</div>
        <button type="button" className="ds-button" onClick={onAdd}>
          Add task today
        </button>
      </div>
      <div className="ds-daylist">
        {tasks.length === 0 ? (
          <div className="ds-muted">No tasks due today.</div>
        ) : (
          tasks.map((t) => (
            <div key={t.id} className="ds-dayevent">
              <span className={`ds-event ds-event--${colorForTask(t)}`} />
              <span className={t.completed ? 'ds-muted' : undefined}>{t.title}</span>
            </div>
          ))
        )}
      </div>
    </section>
  )
}

function AddTaskModal({ defaultDueDate, projects, onClose, onSubmit }) {
  const titleId = useId()
  const dueId = useId()

  const [title, setTitle] = useState('')
  const [dueDate, setDueDate] = useState(defaultDueDate || '')
  const [projectId, setProjectId] = useState('none')
  const [tagsText, setTagsText] = useState('')

  useEffect(() => {
    setDueDate(defaultDueDate || '')
  }, [defaultDueDate])

  return (
    <div className="ds-modalOverlay" role="presentation" onMouseDown={onClose}>
      <div
        className="ds-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Add task"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="ds-modal__top">
          <div className="ds-h3">Add task</div>
          <button type="button" className="ds-icon-button" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        <form
          className="ds-modal__form"
          onSubmit={(e) => {
            e.preventDefault()
            const tags = tagsText
              .split(',')
              .map((t) => t.trim())
              .filter(Boolean)
            onSubmit({ title, dueDate, tags, projectId })
          }}
        >
          <div className="ds-field">
            <label className="ds-label" htmlFor={titleId}>
              Task title
            </label>
            <input
              id={titleId}
              className="ds-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Plan content calendar"
              required
              autoFocus
            />
          </div>

          <div className="ds-field">
            <label className="ds-label" htmlFor={dueId}>
              Due date
            </label>
            <input
              id={dueId}
              className="ds-input"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>

          <div className="ds-field">
            <label className="ds-label" htmlFor="calProject">
              Project
            </label>
            <select
              id="calProject"
              className="ds-input"
              value={projectId}
              onChange={(e) => setProjectId(e.target.value)}
            >
              <option value="none">No project</option>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          <div className="ds-field">
            <label className="ds-label" htmlFor="calTags">
              Tags (comma separated)
            </label>
            <input
              id="calTags"
              className="ds-input"
              value={tagsText}
              onChange={(e) => setTagsText(e.target.value)}
              placeholder="e.g. Housework, Shopping"
            />
          </div>

          <div className="ds-modal__actions">
            <button type="button" className="ds-button" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="ds-button ds-button--primary">
              Add
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}


