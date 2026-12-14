import { request } from '../../../core/api/apiClient';
import { db, nextId, saveDb } from '../../../core/api/mockDb';

/** Data-access layer of the tasks feature. Imitates REST endpoints /projects and /tasks */
export const tasksApi = {
  getProjects: () => request(() => db.projects),

  getTasks: () => request(() => db.tasks),

  createTask: (data) =>
    request(() => {
      if (!data.title?.trim()) throw new Error('Task title is required');
      const task = {
        id: nextId(db.tasks),
        status: 'todo',
        createdAt: new Date().toISOString().slice(0, 10),
        ...data,
        title: data.title.trim(),
      };
      db.tasks.push(task);
      saveDb();
      return task;
    }),

  updateTask: (id, changes) =>
    request(() => {
      const task = db.tasks.find((t) => t.id === id);
      if (!task) throw new Error('Task not found');
      Object.assign(task, changes);
      saveDb();
      return task;
    }),

  deleteTask: (id) =>
    request(() => {
      db.tasks = db.tasks.filter((t) => t.id !== id);
      saveDb();
      return id;
    }),
};
