import { request } from '../../../core/api/apiClient';
import { db } from '../../../core/api/mockDb';

/**
 * Imitates GET /analytics. In a real system the backend would calculate
 * these numbers; the dashboard does not read the tasks feature directly.
 */
export const analyticsApi = {
  getStats: () =>
    request(() => {
      const tasks = db.tasks;
      const count = (status) => tasks.filter((t) => t.status === status).length;
      const done = count('done');

      const byProject = db.projects.map((project) => {
        const projectTasks = tasks.filter((t) => t.projectId === project.id);
        return {
          name: project.name,
          color: project.color,
          total: projectTasks.length,
          done: projectTasks.filter((t) => t.status === 'done').length,
        };
      });

      // Tasks created per day (last 7 dates that have tasks)
      const perDay = {};
      tasks.forEach((t) => {
        perDay[t.createdAt] = (perDay[t.createdAt] || 0) + 1;
      });
      const activity = Object.entries(perDay)
        .sort(([a], [b]) => a.localeCompare(b))
        .slice(-7)
        .map(([date, created]) => ({ date: date.slice(5), created }));

      return {
        total: tasks.length,
        todo: count('todo'),
        inProgress: count('in-progress'),
        done,
        completionRate: tasks.length ? Math.round((done / tasks.length) * 100) : 0,
        byProject,
        activity,
      };
    }),
};
