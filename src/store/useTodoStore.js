import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

function createId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID()
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

const DEFAULT_PROJECTS = [
  { id: 'proj-personal', name: 'Personal', color: 'pink', createdAt: new Date().toISOString() },
  { id: 'proj-work', name: 'Work', color: 'blue', createdAt: new Date().toISOString() },
]

const DEFAULT_STATE = {
  tasks: [],
  projects: DEFAULT_PROJECTS,
  ui: {
    theme: 'light', // 'light' | 'dark'
    page: 'sticky', // 'sticky' | 'calendar' | 'list'
    view: 'sticky', // legacy alias (kept for older persisted state)
    sidebarOpen: false,
    calendar: {
      view: 'month', // 'month' | 'week' | 'day'
      focusDate: new Date().toISOString(), // raw ISO string
    },
    filters: {
      status: 'active', // 'all' | 'active' | 'completed'
      projectId: 'all', // 'all' | projectId
      tag: 'all', // 'all' | tagName
      createdAfter: '', // YYYY-MM-DD
      search: '',
      overdueOnly: false,
    },
  },
}

export const useTodoStore = create(
  persist(
    (set, get) => ({
      ...DEFAULT_STATE,

      /* Theme */
      setTheme: (theme) => set((s) => ({ ui: { ...s.ui, theme } })),
      toggleTheme: () =>
        set((s) => ({
          ui: { ...s.ui, theme: s.ui.theme === 'dark' ? 'light' : 'dark' },
        })),

      /* View */
      setView: (view) => set((s) => ({ ui: { ...s.ui, view } })),
      setPage: (page) => set((s) => ({ ui: { ...s.ui, page } })),
      setCalendarView: (view) =>
        set((s) => ({ ui: { ...s.ui, calendar: { ...s.ui.calendar, view } } })),
      setCalendarFocusDate: (focusDate) =>
        set((s) => ({ ui: { ...s.ui, calendar: { ...s.ui.calendar, focusDate } } })),
      openSidebar: () => set((s) => ({ ui: { ...s.ui, sidebarOpen: true } })),
      closeSidebar: () => set((s) => ({ ui: { ...s.ui, sidebarOpen: false } })),
      toggleSidebar: () => set((s) => ({ ui: { ...s.ui, sidebarOpen: !s.ui.sidebarOpen } })),

      /* Filters */
      setFilter: (key, value) =>
        set((s) => ({
          ui: { ...s.ui, filters: { ...s.ui.filters, [key]: value } },
        })),
      resetFilters: () =>
        set((s) => ({
          ui: { ...s.ui, filters: { ...DEFAULT_STATE.ui.filters } },
        })),

      /* Projects */
      addProject: ({ name, color }) => {
        const trimmed = (name || '').trim()
        if (!trimmed) return
        const id = createId()
        const createdAt = new Date().toISOString()
        set((s) => ({
          projects: [{ id, name: trimmed, color: color || 'blue', createdAt }, ...s.projects],
          ui: { ...s.ui, filters: { ...s.ui.filters, projectId: id } },
        }))
      },
      setProjectColor: (projectId, color) =>
        set((s) => ({
          projects: s.projects.map((p) => (p.id === projectId ? { ...p, color } : p)),
        })),
      removeProject: (projectId) => {
        set((s) => ({
          projects: s.projects.filter((p) => p.id !== projectId),
          tasks: s.tasks.map((t) =>
            t.projectId === projectId ? { ...t, projectId: 'none' } : t
          ),
          ui: {
            ...s.ui,
            filters: {
              ...s.ui.filters,
              projectId: s.ui.filters.projectId === projectId ? 'all' : s.ui.filters.projectId,
            },
          },
        }))
      },

      /* Tasks */
      addTask: ({ title, dueDate, tags, projectId }) => {
        const trimmed = title.trim()
        if (!trimmed) return

        const id = createId()
        const createdAt = new Date().toISOString()
        const normalizedTags = Array.from(
          new Set(
            (tags || [])
              .map((t) => t.trim())
              .filter(Boolean)
              .slice(0, 6)
          )
        )

        const task = {
          id,
          title: trimmed,
          completed: false,
          createdAt, // raw ISO string
          dueDate: dueDate || '', // YYYY-MM-DD (raw)
          tags: normalizedTags,
          projectId: projectId || 'none',
        }

        set((s) => ({ tasks: [task, ...s.tasks] }))
      },
      removeTask: (taskId) => set((s) => ({ tasks: s.tasks.filter((t) => t.id !== taskId) })),
      toggleTask: (taskId) =>
        set((s) => ({
          tasks: s.tasks.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t)),
        })),
      completeAll: () =>
        set((s) => ({
          tasks: s.tasks.map((t) => ({ ...t, completed: true })),
        })),
      clearAll: () => set({ ...DEFAULT_STATE }),

      /* Derived helpers */
      getProjectById: (id) => get().projects.find((p) => p.id === id),
    }),
    {
      name: 'todo-zustand-v1',
      version: 4,
      storage: createJSONStorage(() => localStorage),
      migrate: (persistedState) => {
        // Backwards compatible migration from earlier versions.
        if (!persistedState) return persistedState
        const ui = persistedState.ui || {}
        const filters = ui.filters || {}

        const page = ui.page || ui.view || 'sticky'
        const calendar = ui.calendar || DEFAULT_STATE.ui.calendar
        const projects = (persistedState.projects || DEFAULT_PROJECTS).map((p, idx) => ({
          ...p,
          color: p.color || ['blue', 'yellow', 'pink', 'teal', 'orange'][idx % 5],
        }))
        return {
          ...persistedState,
          projects,
          ui: {
            theme: ui.theme || 'light',
            page,
            view: ui.view || page || 'sticky',
            sidebarOpen: false,
            calendar: {
              ...DEFAULT_STATE.ui.calendar,
              ...calendar,
            },
            filters: {
              ...DEFAULT_STATE.ui.filters,
              ...filters,
            },
          },
        }
      },
      partialize: (state) => ({
        tasks: state.tasks,
        projects: state.projects,
        ui: {
          theme: state.ui.theme,
          page: state.ui.page,
          view: state.ui.view,
          calendar: state.ui.calendar,
          filters: state.ui.filters,
        },
      }),
    }
  )
)


