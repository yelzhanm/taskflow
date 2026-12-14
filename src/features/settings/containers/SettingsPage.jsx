import { useDispatch, useSelector } from 'react-redux';
import { useDocumentTitle } from '../../../shared/hooks';
import { resetDb } from '../../../core/api/mockDb';
import { resetSettings, selectSettings, updateSetting } from '../model/settingsSlice';
import { SettingsForm } from '../components/SettingsForm';

/** CONTAINER: settings page. */
export function SettingsPage() {
  useDocumentTitle('Settings');
  const dispatch = useDispatch();
  const settings = useSelector(selectSettings);

  const handleResetData = () => {
    resetDb();
    window.location.reload();
  };

  return (
    <div className="page">
      <h2>Settings</h2>
      <SettingsForm
        settings={settings}
        onChange={(name, value) => dispatch(updateSetting({ name, value }))}
        onReset={() => dispatch(resetSettings())}
        onResetData={handleResetData}
      />
    </div>
  );
}
