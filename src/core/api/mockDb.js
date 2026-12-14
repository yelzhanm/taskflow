/**
 * In-memory "database" that imitates a backend.
 * Data is saved to localStorage so it survives a page reload.
 * Only the core/api layer and feature api/ files may touch it.
 */
const STORAGE_KEY = 'taskflow-db';

const seed = {
  users: [
    { id: 1, name: 'Demo User', email: 'demo@taskflow.dev', password: 'demo123', role: 'Project Manager' },
  ],
  projects: [
    { id: 1, name: 'Website Redesign', color: '#6366f1' },
    { id: 2, name: 'Mobile App', color: '#10b981' },
    { id: 3, name: 'Marketing Campaign', color: '#f59e0b' },
  ],
  tasks: [
    { id: 1, projectId: 1, title: 'Create wireframes', status: 'done', priority: 'high', createdAt: '2026-12-07' },
    { id: 2, projectId: 1, title: 'Approve color palette', status: 'in-progress', priority: 'medium', createdAt: '2026-12-08' },
    { id: 3, projectId: 1, title: 'Build landing page', status: 'todo', priority: 'high', createdAt: '2026-12-08' },
    { id: 4, projectId: 2, title: 'Set up push notifications', status: 'in-progress', priority: 'high', createdAt: '2026-12-09' },
    { id: 5, projectId: 2, title: 'Write unit tests', status: 'todo', priority: 'low', createdAt: '2026-12-10' },
    { id: 6, projectId: 2, title: 'Publish beta build', status: 'done', priority: 'medium', createdAt: '2026-12-10' },
    { id: 7, projectId: 2, title: 'Fix login bug', status: 'done', priority: 'high', createdAt: '2026-12-10' },
    { id: 8, projectId: 3, title: 'Prepare social posts', status: 'todo', priority: 'medium', createdAt: '2026-12-11' },
    { id: 9, projectId: 3, title: 'Launch newsletter', status: 'done', priority: 'low', createdAt: '2026-12-12' },
    { id: 10, projectId: 3, title: 'Order banner design', status: 'in-progress', priority: 'medium', createdAt: '2026-12-12' },
  ],
  notifications: [
    { id: 1, message: 'Welcome to TaskFlow!', type: 'info', read: false, createdAt: '2026-12-10T09:00:00Z' },
  ],
};

function load() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : structuredClone(seed);
  } catch {
    return structuredClone(seed);
  }
}

export const db = load();

export function saveDb() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch {
    /* storage may be unavailable — the app still works in memory */
  }
}

export function resetDb() {
  Object.assign(db, structuredClone(seed));
  saveDb();
}

export function nextId(list) {
  return list.length ? Math.max(...list.map((item) => item.id)) + 1 : 1;
}
