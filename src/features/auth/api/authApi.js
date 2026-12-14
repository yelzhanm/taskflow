import { request } from '../../../core/api/apiClient';
import { db, saveDb } from '../../../core/api/mockDb';

/** Data-access layer of the auth feature. Imitates POST /login, GET /me, PUT /me */
export const authApi = {
  login: (email, password) =>
    request(() => {
      const user = db.users.find((u) => u.email === email && u.password === password);
      if (!user) throw new Error('Invalid email or password');
      const { password: _hidden, ...safeUser } = user;
      return { token: `fake-token-${user.id}`, user: safeUser };
    }),

  getMe: (token) =>
    request(() => {
      const id = Number(String(token).replace('fake-token-', ''));
      const user = db.users.find((u) => u.id === id);
      if (!user) throw new Error('Session expired');
      const { password: _hidden, ...safeUser } = user;
      return safeUser;
    }),

  updateProfile: (id, changes) =>
    request(() => {
      const user = db.users.find((u) => u.id === id);
      Object.assign(user, changes);
      saveDb();
      const { password: _hidden, ...safeUser } = user;
      return safeUser;
    }),
};
