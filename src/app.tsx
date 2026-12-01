import * as React from 'react';
import { createRoot } from 'react-dom/client';

type IconName =
  | 'grid'
  | 'check'
  | 'folder'
  | 'chart'
  | 'settings'
  | 'search'
  | 'bell'
  | 'plus'
  | 'arrow'
  | 'clock'
  | 'users'
  | 'dots'
  | 'sparkles'
  | 'chevron';

const Icon = ({
  name,
  size = 18,
}: {
  name: IconName;
  size?: number;
}) => {
  const icons: Record<IconName, React.ReactNode> = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /></>,
    check: <><path d="m5 12 4 4L19 6" /><path d="M21 12a9 9 0 1 1-2.6-6.4" /></>,
    folder: <><path d="M3 7.5A2.5 2.5 0 0 1 5.5 5h4l2 2h7A2.5 2.5 0 0 1 21 9.5v8a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z" /><path d="M3 10h18" /></>,
    chart: <><path d="M3 3v18h18" /><path d="m8 14 4-4 4 3 5-7" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.7 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.7-1l-1.7.7-1.4-2.4L7 15a8 8 0 0 1 0-2l-1.1-1.3 1.4-2.4 1.7.7a8 8 0 0 1 1.7-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.7 1l1.7-.7 1.4 2.4L19.4 13a8 8 0 0 1 0 2Z" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    plus: <><path d="M12 5v14" /><path d="M5 12h14" /></>,
    arrow: <><path d="M7 17 17 7" /><path d="M7 7h10v10" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" /></>,
    dots: <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>,
    sparkles: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" /><path d="m19 14 1.1 2.9L23 18l-2.9 1.1L19 22l-1.1-2.9L15 18l2.9-1.1L19 14Z" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
  };

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icons[name]}
    </svg>
  );
};

type Task = {
  id: number;
  title: string;
  project: string;
  time: string;
  color: string;
  completed: boolean;
};

const initialTasks: Task[] = [
  { id: 1, title: 'Review homepage wireframes', project: 'Website redesign', time: '10:30 AM', color: 'violet', completed: false },
  { id: 2, title: 'Send updated proposal to Alex', project: 'Brand campaign', time: '11:45 AM', color: 'peach', completed: false },
  { id: 3, title: 'Prepare notes for sprint review', project: 'Mobile app', time: '1:00 PM', color: 'blue', completed: true },
  { id: 4, title: 'Share moodboard with the team', project: 'Website redesign', time: '2:30 PM', color: 'green', completed: false },
];

const App = () => {
  const [tasks, setTasks] = React.useState(initialTasks);
  const [filter, setFilter] = React.useState<'All' | 'To do' | 'Done'>('All');
  const [search, setSearch] = React.useState('');
  const [showTaskForm, setShowTaskForm] = React.useState(false);
  const [newTask, setNewTask] = React.useState('');

  const visibleTasks = tasks.filter((task) => {
    const matchesSearch = `${task.title} ${task.project}`
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesFilter =
      filter === 'All' ||
      (filter === 'Done' ? task.completed : !task.completed);
    return matchesSearch && matchesFilter;
  });

  const toggleTask = (id: number) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const addTask = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const title = newTask.trim();
    if (!title) return;
    setTasks((currentTasks) => [
      ...currentTasks,
      {
        id: Date.now(),
        title,
        project: 'Personal',
        time: 'Anytime',
        color: 'violet',
        completed: false,
      },
    ]);
    setNewTask('');
    setShowTaskForm(false);
    setFilter('All');
  };

  const completedCount = tasks.filter((task) => task.completed).length;

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#" aria-label="Morrow home">
          <span className="brand-mark"><Icon name="sparkles" size={20} /></span>
          <span>morrow<span className="brand-period">.</span></span>
        </a>

        <div className="workspace-picker">
          <div className="workspace-avatar">S</div>
          <div className="workspace-copy">
            <strong>Studio North</strong>
            <span>Personal workspace</span>
          </div>
          <Icon name="chevron" size={15} />
        </div>

        <nav className="main-nav" aria-label="Main navigation">
          <span className="nav-label">WORKSPACE</span>
          <a className="nav-item active" href="#overview"><Icon name="grid" />Overview</a>
          <a className="nav-item" href="#tasks"><Icon name="check" />My tasks<span className="nav-count">{tasks.filter((task) => !task.completed).length}</span></a>
          <a className="nav-item" href="#projects"><Icon name="folder" />Projects</a>
          <a className="nav-item" href="#insights"><Icon name="chart" />Insights</a>
        </nav>

        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <span className="upgrade-icon"><Icon name="sparkles" size={16} /></span>
            <strong>A little more room?</strong>
            <p>Make space for your next big idea.</p>
            <button type="button" className="upgrade-button">Explore plans <Icon name="arrow" size={14} /></button>
          </div>
          <a className="nav-item settings-link" href="#settings"><Icon name="settings" />Settings</a>
          <div className="profile">
            <div className="profile-avatar">JD</div>
            <div className="profile-copy"><strong>Jamie Davis</strong><span>Free plan</span></div>
            <button type="button" className="icon-button profile-menu" aria-label="Profile options"><Icon name="dots" /></button>
          </div>
        </div>
      </aside>

      <main className="main-content" id="overview">
        <header className="topbar">
          <div className="breadcrumb"><span>Workspace</span><Icon name="chevron" size={14} /><strong>Overview</strong></div>
          <div className="topbar-actions">
            <label className="search-box">
              <Icon name="search" size={17} />
              <input
                type="search"
                placeholder="Search anything..."
                aria-label="Search tasks"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
              <kbd>⌘ K</kbd>
            </label>
            <button type="button" className="icon-button notification-button" aria-label="Notifications">
              <Icon name="bell" size={19} /><span className="notification-dot" />
            </button>
            <div className="top-avatar" aria-label="Jamie Davis">JD</div>
          </div>
        </header>

        <div className="page-content">
          <section className="welcome-row">
            <div>
              <div className="eyebrow"><span className="eyebrow-dot" />TUESDAY, MAY 21, 2024</div>
              <h1>Good morning, Jamie <span className="wave">✳</span></h1>
              <p className="welcome-subtitle">A fresh day to make meaningful progress.</p>
            </div>
            <button type="button" className="primary-button" onClick={() => setShowTaskForm((show) => !show)}>
              <Icon name="plus" size={18} /> Add a task
            </button>
          </section>

          {showTaskForm && (
            <form className="new-task-form" onSubmit={addTask}>
              <label htmlFor="new-task">What would you like to get done?</label>
              <input
                id="new-task"
                autoFocus
                value={newTask}
                onChange={(event) => setNewTask(event.target.value)}
                placeholder="e.g. Plan the next big thing"
              />
              <button type="submit" className="primary-button">Create task</button>
              <button type="button" className="cancel-button" onClick={() => setShowTaskForm(false)}>Cancel</button>
            </form>
          )}

          <section className="stats-grid" aria-label="Your productivity at a glance">
            <article className="stat-card">
              <div className="stat-top"><span className="stat-icon lavender"><Icon name="check" /></span><span className="stat-trend positive"><Icon name="arrow" size={13} /> 12%</span></div>
              <span className="stat-label">Tasks completed</span>
              <div className="stat-value">{completedCount}<span> / {tasks.length}</span></div>
              <div className="stat-foot"><span className="mini-progress"><i style={{ width: `${tasks.length ? (completedCount / tasks.length) * 100 : 0}%` }} /></span><span>this week</span></div>
            </article>
            <article className="stat-card">
              <div className="stat-top"><span className="stat-icon mint"><Icon name="clock" /></span><span className="stat-trend positive"><Icon name="arrow" size={13} /> 8%</span></div>
              <span className="stat-label">Focus time</span>
              <div className="stat-value">18.5<span> hrs</span></div>
              <div className="stat-foot"><span className="stat-foot-copy">A little more than last week</span></div>
            </article>
            <article className="stat-card">
              <div className="stat-top"><span className="stat-icon peach"><Icon name="folder" /></span><span className="stat-neutral">On track</span></div>
              <span className="stat-label">Active projects</span>
              <div className="stat-value">6</div>
              <div className="stat-foot"><span className="stat-foot-copy">Across 3 teams</span></div>
            </article>
            <article className="stat-card">
              <div className="stat-top"><span className="stat-icon blue"><Icon name="sparkles" /></span><span className="stat-trend positive"><Icon name="arrow" size={13} /> 3</span></div>
              <span className="stat-label">Day streak</span>
              <div className="stat-value">9<span> days</span></div>
              <div className="stat-foot"><span className="stat-foot-copy">You're building a great rhythm</span></div>
            </article>
          </section>

          <section className="content-grid">
            <div className="left-column">
              <article className="panel focus-panel" id="insights">
                <div className="panel-heading">
                  <div><h2>Your focus</h2><p>A little progress, every day.</p></div>
                  <button type="button" className="select-button">This week <Icon name="chevron" size={14} /></button>
                </div>
                <div className="chart-summary"><strong>18.5 <span>hrs</span></strong><span className="chart-summary-note"><span className="tiny-trend">↗</span> 8% vs. last week</span></div>
                <div className="chart" role="img" aria-label="Focus time chart showing 18.5 hours this week">
                  <div className="chart-y-labels"><span>8h</span><span>6h</span><span>4h</span><span>2h</span><span>0h</span></div>
                  <div className="chart-area">
                    <div className="chart-grid-lines"><i /><i /><i /><i /><i /></div>
                    <svg className="chart-svg" viewBox="0 0 700 170" preserveAspectRatio="none" aria-hidden="true">
                      <defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#8b77df" stopOpacity=".2" /><stop offset="100%" stopColor="#8b77df" stopOpacity="0" /></linearGradient></defs>
                      <path d="M0 123 C35 120 48 104 83 105 S130 121 166 98 S214 77 249 88 S298 106 332 76 S380 49 415 66 S464 81 498 53 S548 67 581 43 S633 34 665 41 S689 30 700 24 L700 170 L0 170 Z" fill="url(#chartFill)" />
                      <path d="M0 123 C35 120 48 104 83 105 S130 121 166 98 S214 77 249 88 S298 106 332 76 S380 49 415 66 S464 81 498 53 S548 67 581 43 S633 34 665 41 S689 30 700 24" fill="none" stroke="#8873d8" strokeWidth="3" vectorEffect="non-scaling-stroke" />
                      <circle cx="498" cy="53" r="5" fill="#fff" stroke="#8873d8" strokeWidth="3" vectorEffect="non-scaling-stroke" />
                    </svg>
                    <div className="chart-x-labels"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
                  </div>
                </div>
              </article>

              <article className="panel tasks-panel" id="tasks">
                <div className="panel-heading tasks-heading">
                  <div><h2>Today's tasks <span className="task-count">{tasks.filter((task) => !task.completed).length}</span></h2><p>One thing at a time. You've got this.</p></div>
                  <button type="button" className="text-button" onClick={() => setShowTaskForm(true)}>+ New task</button>
                </div>
                <div className="task-filters" role="group" aria-label="Filter tasks">
                  {(['All', 'To do', 'Done'] as const).map((option) => (
                    <button
                      type="button"
                      key={option}
                      className={`filter-button${filter === option ? ' selected' : ''}`}
                      onClick={() => setFilter(option)}
                      aria-pressed={filter === option}
                    >
                      {option}
                    </button>
                  ))}
                </div>
                <div className="task-list">
                  {visibleTasks.length > 0 ? visibleTasks.map((task) => (
                    <div className={`task-row${task.completed ? ' completed' : ''}`} key={task.id}>
                      <button
                        type="button"
                        className={`task-check${task.completed ? ' checked' : ''}`}
                        aria-label={`${task.completed ? 'Mark incomplete' : 'Complete'}: ${task.title}`}
                        onClick={() => toggleTask(task.id)}
                      >
                        {task.completed && <Icon name="check" size={13} />}
                      </button>
                      <div className={`task-color ${task.color}`} />
                      <div className="task-main"><strong>{task.title}</strong><span>{task.project}</span></div>
                      <span className="task-time"><Icon name="clock" size={14} />{task.time}</span>
                      <button type="button" className="icon-button task-menu" aria-label={`More options for ${task.title}`}><Icon name="dots" size={17} /></button>
                    </div>
                  )) : (
                    <div className="empty-state">{search ? 'No tasks match your search.' : 'Nothing here yet. Enjoy the breathing room.'}</div>
                  )}
                </div>
                <button type="button" className="view-all-button" onClick={() => setFilter(filter === 'All' ? 'To do' : 'All')}>
                  {filter === 'All' ? 'Show only things to do' : 'Show all tasks'} <Icon name="arrow" size={14} />
                </button>
              </article>
            </div>

            <div className="right-column">
              <article className="panel projects-panel" id="projects">
                <div className="panel-heading">
                  <div><h2>In the works</h2><p>Good things are taking shape.</p></div>
                  <button type="button" className="icon-button" aria-label="More project options"><Icon name="dots" /></button>
                </div>
                <div className="project-list">
                  <div className="project-item">
                    <div className="project-top"><span className="project-icon project-purple"><Icon name="sparkles" size={17} /></span><span className="project-due">Due Jun 04</span></div>
                    <strong>Website redesign</strong><span className="project-category">Design · 4 members</span>
                    <div className="project-progress"><div className="progress-label"><span>Progress</span><strong>72%</strong></div><div className="progress-track"><i className="purple-progress" /></div></div>
                    <div className="project-bottom"><div className="avatar-stack"><span className="mini-avatar avatar-lilac">JD</span><span className="mini-avatar avatar-coral">AL</span><span className="mini-avatar avatar-gold">MK</span><span className="mini-avatar avatar-more">+1</span></div><span className="project-tasks">8/11 tasks</span></div>
                  </div>
                  <div className="project-item">
                    <div className="project-top"><span className="project-icon project-green"><Icon name="chart" size={17} /></span><span className="project-due">Due Jun 12</span></div>
                    <strong>Spring brand campaign</strong><span className="project-category">Marketing · 3 members</span>
                    <div className="project-progress"><div className="progress-label"><span>Progress</span><strong>45%</strong></div><div className="progress-track"><i className="green-progress" /></div></div>
                    <div className="project-bottom"><div className="avatar-stack"><span className="mini-avatar avatar-coral">AL</span><span className="mini-avatar avatar-blue">TS</span><span className="mini-avatar avatar-gold">MK</span></div><span className="project-tasks">5/12 tasks</span></div>
                  </div>
                </div>
                <button type="button" className="all-projects-button">View all projects <Icon name="arrow" size={14} /></button>
              </article>

              <article className="panel activity-panel">
                <div className="panel-heading"><div><h2>Little moments</h2><p>Nice things happening around you.</p></div><span className="activity-spark"><Icon name="sparkles" size={17} /></span></div>
                <div className="activity-list">
                  <div className="activity-item"><div className="activity-avatar activity-coral">AL</div><div><p><strong>Alex Lee</strong> left a note on <strong>Homepage concepts</strong></p><span>“This direction feels just right!”</span><small>12 min ago</small></div></div>
                  <div className="activity-item"><div className="activity-avatar activity-blue">TS</div><div><p><strong>Taylor Smith</strong> completed a task in <strong>Mobile app</strong></p><small>1 hour ago</small></div></div>
                </div>
                <button type="button" className="activity-link">See what's new <Icon name="arrow" size={14} /></button>
              </article>

              <div className="quote-card">
                <span className="quote-mark">“</span>
                <p>Small steps every day add up to big change.</p>
                <span className="quote-credit">A gentle reminder for today</span>
                <span className="quote-decoration">✳</span>
              </div>
            </div>
          </section>
          <footer className="page-footer"><span>Made for the work that matters.</span><span>Take a breath. You're doing great.</span></footer>
        </div>
      </main>
    </div>
  );
};

const root = createRoot(document.body);
root.render(<App />);
