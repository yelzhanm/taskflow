import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit';
import { tasksApi } from '../api/tasksApi';

export const TASK_STATUSES = ['todo', 'in-progress', 'done'];
export const STATUS_LABELS = { todo: 'To do', 'in-progress': 'In progress', done: 'Done' };

// ---- Async actions ----
export const fetchTasksData = createAsyncThunk('tasks/fetchAll', async () => {
  // Projects and tasks are loaded in parallel
  const [projects, tasks] = await Promise.all([tasksApi.getProjects(), tasksApi.getTasks()]);
  return { projects, tasks };
});

export const addTask = createAsyncThunk('tasks/add', (data) => tasksApi.createTask(data));

export const changeTaskStatus = createAsyncThunk('tasks/changeStatus', ({ id, status }) =>
  tasksApi.updateTask(id, { status })
);

export const removeTask = createAsyncThunk('tasks/remove', (id) => tasksApi.deleteTask(id));

// ---- State ----
const tasksSlice = createSlice({
  name: 'tasks',
  initialState: {
    projects: [],
    items: [],
    status: 'idle', // status of loading the list
    error: null,
    mutationError: null, // error of add / update / delete
    filters: { projectId: 'all', status: 'all', search: '' },
  },
  reducers: {
    setFilter(state, action) {
      const { name, value } = action.payload;
      state.filters[name] = value;
    },
    clearMutationError(state) {
      state.mutationError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasksData.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchTasksData.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.projects = action.payload.projects;
        state.items = action.payload.tasks;
      })
      .addCase(fetchTasksData.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(addTask.fulfilled, (state, action) => {
        state.items.push(action.payload);
        state.mutationError = null;
      })
      .addCase(changeTaskStatus.fulfilled, (state, action) => {
        const task = state.items.find((t) => t.id === action.payload.id);
        if (task) task.status = action.payload.status;
        state.mutationError = null;
      })
      .addCase(removeTask.fulfilled, (state, action) => {
        state.items = state.items.filter((t) => t.id !== action.payload);
        state.mutationError = null;
      })
      // One handler for errors of all three mutations
      .addMatcher(
        (action) => action.type.startsWith('tasks/') && action.type.endsWith('/rejected') && action.type !== fetchTasksData.rejected.type,
        (state, action) => {
          state.mutationError = action.error.message;
        }
      );
  },
});

export const { setFilter, clearMutationError } = tasksSlice.actions;
export default tasksSlice.reducer;

// ---- Selectors ----
export const selectTasksState = (state) => state.tasks;
export const selectProjects = (state) => state.tasks.projects;
export const selectFilters = (state) => state.tasks.filters;
const selectItems = (state) => state.tasks.items;

/** Memoized: recalculated only when tasks or filters change. */
export const selectFilteredTasks = createSelector([selectItems, selectFilters], (items, filters) =>
  items.filter((task) => {
    if (filters.projectId !== 'all' && task.projectId !== Number(filters.projectId)) return false;
    if (filters.status !== 'all' && task.status !== filters.status) return false;
    if (filters.search && !task.title.toLowerCase().includes(filters.search.toLowerCase())) return false;
    return true;
  })
);
