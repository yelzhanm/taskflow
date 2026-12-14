import { request } from '../../../core/api/apiClient';
import { db, saveDb } from '../../../core/api/mockDb';

/** Imitates GET /notifications and PATCH /notifications/read-all */
export const notificationsApi = {
  getAll: () => request(() => db.notifications),
  markAllRead: () =>
    request(() => {
      db.notifications.forEach((n) => (n.read = true));
      saveDb();
      return true;
    }),
};
