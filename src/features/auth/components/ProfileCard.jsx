import { useState } from 'react';
import { Button, Card } from '../../../shared/components';

/** PRESENTER: shows and edits the profile. */
export function ProfileCard({ user, onSave, onLogout }) {
  const [name, setName] = useState(user.name);
  const [role, setRole] = useState(user.role);
  const [saved, setSaved] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    await onSave({ name, role });
    setSaved(true);
  };

  return (
    <Card title="My profile">
      <div className="profile-head">
        <div className="avatar">{user.name.charAt(0)}</div>
        <div>
          <strong>{user.name}</strong>
          <div className="muted">{user.email}</div>
        </div>
      </div>
      <form className="form-grid" onSubmit={handleSubmit}>
        <label>
          Name
          <input value={name} onChange={(e) => { setName(e.target.value); setSaved(false); }} />
        </label>
        <label>
          Role
          <input value={role} onChange={(e) => { setRole(e.target.value); setSaved(false); }} />
        </label>
        <div className="row">
          <Button type="submit">Save</Button>
          <Button type="button" variant="secondary" onClick={onLogout}>Log out</Button>
          {saved && <span className="success">Saved ✓</span>}
        </div>
      </form>
    </Card>
  );
}
