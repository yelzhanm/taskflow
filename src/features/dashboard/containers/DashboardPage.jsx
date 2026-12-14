import { useSelector } from 'react-redux';
import { AsyncContent, Button, Card } from '../../../shared/components';
import { useDocumentTitle, useLoadOnce } from '../../../shared/hooks';
import { fetchStats, selectDashboard } from '../model/dashboardSlice';
import { StatCard } from '../components/StatCard';
import { StatusPieChart } from '../components/StatusPieChart';
import { ProjectProgressChart } from '../components/ProjectProgressChart';
import { ActivityChart } from '../components/ActivityChart';

/** CONTAINER: dashboard with analytics and charts. */
export function DashboardPage() {
  useDocumentTitle('Dashboard');
  const { stats, status, error, lastUpdated } = useSelector(selectDashboard);
  const reload = useLoadOnce(status, fetchStats);

  return (
    <div className="page">
      <div className="page-head">
        <h2>Dashboard</h2>
        <div className="row">
          {lastUpdated && <span className="muted small">Updated {lastUpdated}</span>}
          <Button variant="secondary" onClick={reload}>↻ Refresh</Button>
        </div>
      </div>
      <AsyncContent status={status} error={error} onRetry={reload}>
        {stats && (
          <>
            <div className="stats-grid">
              <StatCard label="Total tasks" value={stats.total} accent="#6366f1" />
              <StatCard label="In progress" value={stats.inProgress} accent="#f59e0b" />
              <StatCard label="Completed" value={stats.done} accent="#10b981" />
              <StatCard label="Completion rate" value={`${stats.completionRate}%`} accent="#ec4899" />
            </div>
            <div className="charts-grid">
              <Card title="Tasks by status">
                <StatusPieChart todo={stats.todo} inProgress={stats.inProgress} done={stats.done} />
              </Card>
              <Card title="Progress by project">
                <ProjectProgressChart data={stats.byProject} />
              </Card>
            </div>
            <Card title="Activity (tasks created per day)">
              <ActivityChart data={stats.activity} />
            </Card>
          </>
        )}
      </AsyncContent>
    </div>
  );
}
