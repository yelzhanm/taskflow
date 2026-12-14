import { Button, Card } from '../../../shared/components';

/** PRESENTER: settings controls. */
export function SettingsForm({ settings, onChange, onReset, onResetData }) {
  return (
    <>
      <Card title="Appearance">
        <label className="switch-row">
          <span>Dark theme</span>
          <input
            type="checkbox"
            checked={settings.theme === 'dark'}
            onChange={(e) => onChange('theme', e.target.checked ? 'dark' : 'light')}
          />
        </label>
      </Card>
      <Card title="Notifications">
        <label className="switch-row">
          <span>Notify me when tasks are created, updated or deleted</span>
          <input
            type="checkbox"
            checked={settings.notifyOnTaskChange}
            onChange={(e) => onChange('notifyOnTaskChange', e.target.checked)}
          />
        </label>
      </Card>
      <Card title="Developer / demo options">
        <label className="switch-row">
          <span>Simulate API errors (≈50% of requests fail)</span>
          <input
            type="checkbox"
            checked={settings.simulateErrors}
            onChange={(e) => onChange('simulateErrors', e.target.checked)}
          />
        </label>
        <label className="switch-row">
          <span>API delay: {settings.apiDelay} ms</span>
          <input
            type="range" min="0" max="3000" step="100"
            value={settings.apiDelay}
            onChange={(e) => onChange('apiDelay', Number(e.target.value))}
          />
        </label>
        <div className="row">
          <Button variant="secondary" onClick={onReset}>Reset settings</Button>
          <Button variant="danger" onClick={onResetData}>Reset demo data</Button>
        </div>
      </Card>
    </>
  );
}
