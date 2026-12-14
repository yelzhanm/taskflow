import { useEffect, useState } from 'react';
import { useDebounce } from '../../../shared/hooks';
import { STATUS_LABELS, TASK_STATUSES } from '../model/tasksSlice';

/** PRESENTER: filter controls. Search is debounced so we don't filter on every key press. */
export function TaskFilters({ projects, filters, onChange }) {
  const [search, setSearch] = useState(filters.search);
  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    if (debouncedSearch !== filters.search) onChange('search', debouncedSearch);
  }, [debouncedSearch]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="filters">
      <input placeholder="🔍 Search tasks..." value={search} onChange={(e) => setSearch(e.target.value)} />
      <select value={filters.projectId} onChange={(e) => onChange('projectId', e.target.value)}>
        <option value="all">All projects</option>
        {projects.map((p) => (
          <option key={p.id} value={p.id}>{p.name}</option>
        ))}
      </select>
      <select value={filters.status} onChange={(e) => onChange('status', e.target.value)}>
        <option value="all">All statuses</option>
        {TASK_STATUSES.map((s) => (
          <option key={s} value={s}>{STATUS_LABELS[s]}</option>
        ))}
      </select>
    </div>
  );
}
