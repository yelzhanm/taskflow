import { useState } from 'react';
import { Button } from '../../../shared/components';

/** PRESENTER: form to create a task. */
export function TaskForm({ projects, onSubmit }) {
  const [title, setTitle] = useState('');
  const [projectId, setProjectId] = useState(projects[0]?.id ?? '');
  const [priority, setPriority] = useState('medium');
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!title.trim()) return;
    setIsSaving(true);
    try {
      await onSubmit({ title, projectId: Number(projectId), priority });
      setTitle(''); // clear only on success
    } catch {
      /* error is shown by the container */
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input placeholder="New task title..." value={title} onChange={(e) => setTitle(e.target.value)} />
      <select value={projectId} onChange={(e) => setProjectId(e.target.value)}>
        {projects.map((p) => (
          <option key={p.id} value={p.id}>{p.name}</option>
        ))}
      </select>
      <select value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <Button type="submit" disabled={isSaving || !title.trim()}>
        {isSaving ? 'Adding...' : '+ Add task'}
      </Button>
    </form>
  );
}
