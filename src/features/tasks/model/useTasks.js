import { useDispatch, useSelector } from 'react-redux';
import { useLoadOnce } from '../../../shared/hooks';
import {
  addTask, changeTaskStatus, clearMutationError, fetchTasksData, removeTask,
  selectFilteredTasks, selectFilters, selectProjects, selectTasksState, setFilter,
} from './tasksSlice';

/**
 * Custom hook = facade of the tasks feature.
 * The container calls one hook instead of knowing every action and selector.
 */
export function useTasks() {
  const dispatch = useDispatch();
  const { status, error, mutationError } = useSelector(selectTasksState);
  const tasks = useSelector(selectFilteredTasks);
  const projects = useSelector(selectProjects);
  const filters = useSelector(selectFilters);
  const reload = useLoadOnce(status, fetchTasksData);

  return {
    tasks, projects, filters, status, error, mutationError, reload,
    add: (data) => dispatch(addTask(data)).unwrap(),
    changeStatus: (id, newStatus) => dispatch(changeTaskStatus({ id, status: newStatus })),
    remove: (id) => dispatch(removeTask(id)),
    setFilter: (name, value) => dispatch(setFilter({ name, value })),
    dismissError: () => dispatch(clearMutationError()),
  };
}
