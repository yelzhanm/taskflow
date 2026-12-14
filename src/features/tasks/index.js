/** Public API of the tasks feature. */
export { default as tasksReducer, addTask, changeTaskStatus, removeTask } from './model/tasksSlice';
export { TasksPage } from './containers/TasksPage';
