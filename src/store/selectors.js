import { endOfDay, isAfter, isBefore, isValid, parseISO } from 'date-fns'

export function selectAllTags(tasks) {
  const set = new Set()
  for (const t of tasks) for (const tag of t.tags || []) set.add(tag)
  return Array.from(set).sort((a, b) => a.localeCompare(b))
}

export function isTaskOverdue(task, now = new Date()) {
  if (!task?.dueDate) return false
  if (task.completed) return false
  const due = endOfDay(parseISO(task.dueDate))
  if (!isValid(due)) return false
  return isBefore(due, now)
}

export function filterTasks(tasks, filters) {
  const {
    status = 'all',
    projectId = 'all',
    tag = 'all',
    createdAfter = '',
    search = '',
    overdueOnly = false,
  } = filters || {}

  const q = search.trim().toLowerCase()
  const createdAfterDate = createdAfter ? parseISO(createdAfter) : null

  return tasks.filter((t) => {
    if (status === 'active' && t.completed) return false
    if (status === 'completed' && !t.completed) return false

    if (projectId !== 'all' && (t.projectId || 'none') !== projectId) return false

    if (tag !== 'all' && !(t.tags || []).includes(tag)) return false

    if (createdAfterDate) {
      const created = parseISO(t.createdAt)
      if (!isValid(created) || !isAfter(created, createdAfterDate)) return false
    }

    if (overdueOnly && !isTaskOverdue(t)) return false

    if (q) {
      const hay = `${t.title} ${(t.tags || []).join(' ')}`.toLowerCase()
      if (!hay.includes(q)) return false
    }

    return true
  })
}

export function selectCounts(tasks) {
  const total = tasks.length
  const completed = tasks.filter((t) => t.completed).length
  const active = total - completed
  return { total, completed, active }
}

export function selectProjectCounts(tasks, projects) {
  const counts = {}
  for (const p of projects) counts[p.id] = { total: 0, completed: 0 }
  counts.none = { total: 0, completed: 0 }

  for (const t of tasks) {
    const pid = t.projectId || 'none'
    if (!counts[pid]) counts[pid] = { total: 0, completed: 0 }
    counts[pid].total += 1
    if (t.completed) counts[pid].completed += 1
  }
  return counts
}


