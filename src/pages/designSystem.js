import { icon } from '../components/icons.js';
import { toast } from '../utils/dom.js';

const brandColors = [
  { name: 'Likers Blue', token: '--blue', hex: '#027AFD', role: 'Primary', ink: 'light' },
  { name: 'Blue Hover', token: '--blue-hover', hex: '#0069DF', role: 'Interactive hover', ink: 'light' },
  { name: 'Blue Active', token: '--blue-active', hex: '#0056B8', role: 'Pressed / links', ink: 'light' },
  { name: 'Blue Light', token: '--blue-light', hex: '#EAF4FF', role: 'Tinted surfaces', ink: 'dark' },
  { name: 'Canvas', token: '--bg', hex: '#F8FAFC', role: 'Page background', ink: 'dark' },
  { name: 'Ink', token: '--ink', hex: '#0F172A', role: 'Primary text', ink: 'light' },
];

const screenColors = [
  { name: 'Screen accent', hex: '#4F46E5', role: 'Exported primary' },
  { name: 'Accent hover', hex: '#4338CA', role: 'Exported hover' },
  { name: 'Accent container', hex: '#EEF2FF', role: 'Selected surfaces' },
  { name: 'Secondary ink', hex: '#64748B', role: 'Labels and help' },
  { name: 'Hairline', hex: '#E2E8F0', role: '1px borders' },
  { name: 'Surface', hex: '#FFFFFF', role: 'Cards and panels' },
];

const statusColors = [
  { name: 'Working', color: '#16A34A', bg: '#DCFCE7', ink: '#15803D', icon: 'play' },
  { name: 'On break', color: '#F59E0B', bg: '#FEF3C7', ink: '#B45309', icon: 'clock' },
  { name: 'Late', color: '#EA580C', bg: '#FFEDD5', ink: '#C2410C', icon: 'clock' },
  { name: 'Absent', color: '#DC2626', bg: '#FEE2E2', ink: '#B91C1C', icon: 'close' },
  { name: 'On leave', color: '#7C3AED', bg: '#EDE9FE', ink: '#6D28D9', icon: 'calendar' },
  { name: 'Half-day', color: '#0EA5E9', bg: '#E0F2FE', ink: '#0369A1', icon: 'clock' },
  { name: 'Holiday', color: '#0D9488', bg: '#CCFBF1', ink: '#0F766E', icon: 'spark' },
  { name: 'Needs review', color: '#E11D48', bg: '#FFE4E6', ink: '#BE123C', icon: 'alert' },
];

const typeScale = [
  { token: 'display-lg', size: '40px', line: '48px', weight: '700', sample: 'Attendance, clearly.' },
  { token: 'headline-lg', size: '24px', line: '32px', weight: '600', sample: 'Today’s overview' },
  { token: 'headline-md', size: '18px', line: '28px', weight: '600', sample: 'Live team status' },
  { token: 'title-sm', size: '16px', line: '24px', weight: '600', sample: 'End-of-day note' },
  { token: 'body-md', size: '14px', line: '20px', weight: '400', sample: 'Only one task timer can run at a time.' },
  { token: 'body-sm', size: '13px', line: '18px', weight: '400', sample: 'Included in today’s automated summary.' },
  { token: 'label-lg', size: '14px', line: '20px', weight: '500', sample: 'Clock out' },
  { token: 'label-md', size: '12px', line: '16px', weight: '500', sample: 'Required hours' },
  { token: 'label-sm', size: '11px', line: '16px', weight: '600', sample: 'IST · UTC+05:30' },
];

const iconNames = [
  ['dashboard', 'Dashboard'],
  ['group', 'Employees'],
  ['task_alt', 'Tasks'],
  ['calendar_month', 'Calendar'],
  ['schedule', 'Time'],
  ['timer', 'Timer'],
  ['work_history', 'Hours'],
  ['bar_chart', 'Reports'],
  ['history_edu', 'Audit'],
  ['settings', 'Settings'],
  ['notifications', 'Alerts'],
  ['search', 'Search'],
  ['flag', 'Flag'],
  ['event_busy', 'Leave'],
  ['fact_check', 'Review'],
  ['celebration', 'Holiday'],
  ['dark_mode', 'Theme'],
  ['visibility', 'View'],
];

export function renderDesignSystem() {
  return {
    title: 'Design System — Likers AMS UI/UX Showcase',
    html: `
      <div class="page design-system-page">
        <section class="ds-hero">
          <div class="container">
            <p class="eyebrow" data-reveal><span class="eyebrow-mark"></span> Design system · v1.0</p>
            <div class="ds-hero-grid">
              <h1 data-reveal>The system behind<br /><span class="text-blue">the screens.</span></h1>
              <div class="ds-hero-copy" data-reveal>
                <p>
                  A calm, structured enterprise language for a fully remote workforce.
                  Generous whitespace, crisp slate borders, and status colours that always
                  pair with a label.
                </p>
                <div class="ds-hero-meta">
                  <span><strong>Inter</strong> Interface type</span>
                  <span><strong>8px</strong> Spacing grid</span>
                  <span><strong>12px</strong> Surface radius</span>
                  <span><strong>1px</strong> Hairline borders</span>
                </div>
              </div>
            </div>

            <div class="ds-brand-note" data-reveal>
              <span class="ds-brand-note-icon">${icon('info')}</span>
              <p>
                <strong>Two blues, one identity.</strong>
                This showcase uses Likers Blue <code>#027AFD</code> as its official brand colour.
                The exported Stitch screens use Indigo <code>#4F46E5</code> as their in-product
                interactive accent. Both are documented here; neither source file was edited.
              </p>
            </div>
          </div>
        </section>

        <nav class="ds-nav" aria-label="Design system sections" data-ds-nav>
          <div class="container ds-nav-inner">
            <a href="#brand" class="is-active">Brand colour</a>
            <a href="#screen-colour">Screen palette</a>
            <a href="#status">Status</a>
            <a href="#type">Typography</a>
            <a href="#buttons">Buttons</a>
            <a href="#inputs">Inputs</a>
            <a href="#cards">Cards</a>
            <a href="#badges">Badges</a>
            <a href="#navigation">Navigation</a>
            <a href="#tables">Tables</a>
            <a href="#icons">Icons</a>
            <a href="#foundations">Foundations</a>
          </div>
        </nav>

        <div class="container ds-content">
          <section class="ds-section" id="brand">
            <div class="ds-section-head">
              <span class="ds-section-index">01</span>
              <div>
                <p class="eyebrow">Official brand</p>
                <h2>Likers Blue</h2>
              </div>
              <p>
                The presentation layer uses the official #027AFD blue family. Click any
                swatch to copy its hex value.
              </p>
            </div>
            <div class="brand-palette">
              ${brandColors
                .map(
                  (color) => `
                    <button class="colour-card colour-${color.ink}" type="button" data-copy-color="${color.hex}" aria-label="Copy ${color.name} colour ${color.hex}" style="--colour:${color.hex}">
                      <span class="colour-top">
                        <span class="colour-role">${color.role}</span>
                        <span class="colour-copy">${icon('copy')}</span>
                      </span>
                      <span class="colour-sample">
                        <span class="colour-hex">${color.hex}</span>
                        <span class="colour-name">${color.name}</span>
                      </span>
                      <span class="colour-token">${color.token}</span>
                    </button>
                  `,
                )
                .join('')}
            </div>
          </section>

          <section class="ds-section" id="screen-colour">
            <div class="ds-section-head">
              <span class="ds-section-index">02</span>
              <div>
                <p class="eyebrow">Exported screens</p>
                <h2>Indigo &amp; slate</h2>
              </div>
              <p>
                These are the actual core tokens found in the supplied HTML exports:
                an indigo interactive accent with cool slate neutrals.
              </p>
            </div>
            <div class="screen-palette">
              ${screenColors
                .map(
                  (color) => `
                    <button class="screen-colour" type="button" data-copy-color="${color.hex}" aria-label="Copy ${color.name} colour ${color.hex}">
                      <span class="screen-colour-swatch" style="--colour:${color.hex}"></span>
                      <span class="screen-colour-body">
                        <span class="screen-colour-name">${color.name}</span>
                        <span class="screen-colour-role">${color.role}</span>
                      </span>
                      <span class="screen-colour-hex">${color.hex}</span>
                    </button>
                  `,
                )
                .join('')}
            </div>
            <div class="token-note">
              ${icon('code')}
              <p>
                Source token examples: <code>light-primary: #4F46E5</code>,
                <code>light-background: #F8FAFC</code>, <code>light-on-surface: #0F172A</code>,
                <code>light-outline-variant: #E2E8F0</code>.
              </p>
            </div>
          </section>

          <section class="ds-section" id="status">
            <div class="ds-section-head">
              <span class="ds-section-index">03</span>
              <div>
                <p class="eyebrow">Semantic colour</p>
                <h2>Status with a signal</h2>
              </div>
              <p>
                Status colours are reserved for attendance, timer, and task states.
                Each is always paired with an icon or text label — never colour alone.
              </p>
            </div>
            <div class="status-grid">
              ${statusColors
                .map(
                  (status) => `
                    <div class="status-token" style="--status:${status.color};--status-bg:${status.bg};--status-ink:${status.ink}">
                      <span class="status-pill">${icon(status.icon)} ${status.name}</span>
                      <span class="status-values">
                        <code>${status.color}</code>
                        <code>${status.bg}</code>
                      </span>
                    </div>
                  `,
                )
                .join('')}
            </div>
          </section>

          <section class="ds-section" id="type">
            <div class="ds-section-head">
              <span class="ds-section-index">04</span>
              <div>
                <p class="eyebrow">Typography</p>
                <h2>Inter, tuned for density</h2>
              </div>
              <p>
                Interface copy uses Inter, with tabular numerals for live timers, hour counters,
                dates, and table figures. The scale stays compact so dense tables remain readable.
              </p>
            </div>
            <div class="type-layout">
              <div class="type-specimen">
                <div class="type-specimen-label">Interface / Inter</div>
                <div class="type-big">Aa</div>
                <div class="type-properties">
                  <span>abcdefghijklmnopqrstuvwxyz</span>
                  <span>0123456789 · ₹ % ( ) / —</span>
                </div>
                <div class="type-sample-block">
                  <span class="specimen-kicker">05:42:18 <small>IST</small></span>
                  <p>Good afternoon, Ananya</p>
                  <small>Tuesday, Dec 1, 2026 · 03:14 PM IST</small>
                </div>
              </div>
              <div class="type-scale">
                ${typeScale
                  .map(
                    (type) => `
                      <div class="type-row">
                        <div class="type-row-meta">
                          <span class="type-token">${type.token}</span>
                          <span>${type.size} / ${type.line} · ${type.weight}</span>
                        </div>
                        <div class="type-row-sample type-${type.token}" style="font-size:${type.size};line-height:${type.line};font-weight:${type.weight}">
                          ${type.sample}
                        </div>
                      </div>
                    `,
                  )
                  .join('')}
              </div>
            </div>
          </section>

          <section class="ds-section" id="buttons">
            <div class="ds-section-head">
              <span class="ds-section-index">05</span>
              <div>
                <p class="eyebrow">Components</p>
                <h2>Buttons</h2>
              </div>
              <p>
                Verb-first labels name the outcome. Primary actions use Likers Blue in this
                showcase; the source product uses indigo. Corners stay at 8px.
              </p>
            </div>
            <div class="component-panel">
              <div class="component-row">
                <span class="component-label">Primary</span>
                <div class="component-demo">
                  <button class="btn btn-primary" type="button">Clock in ${icon('play')}</button>
                  <button class="btn btn-primary" type="button" disabled>Disabled</button>
                </div>
              </div>
              <div class="component-row">
                <span class="component-label">Secondary &amp; ghost</span>
                <div class="component-demo">
                  <button class="btn btn-secondary" type="button">Cancel</button>
                  <button class="btn btn-ghost" type="button">View log ${icon('arrow-right')}</button>
                  <button class="btn btn-outline-blue" type="button">Add employee ${icon('plus')}</button>
                </div>
              </div>
              <div class="component-row">
                <span class="component-label">Destructive</span>
                <div class="component-demo">
                  <button class="btn btn-danger" type="button">Deactivate account</button>
                  <button class="btn btn-icon" style="--icon-bg:#FEE2E2;--icon-ink:#B91C1C" type="button" aria-label="Delete">${icon('close')}</button>
                </div>
              </div>
              <div class="component-row">
                <span class="component-label">Sizes</span>
                <div class="component-demo">
                  <button class="btn btn-primary btn-sm" type="button">Small</button>
                  <button class="btn btn-primary" type="button">Default</button>
                  <button class="btn btn-primary btn-lg" type="button">Large</button>
                </div>
              </div>
            </div>
          </section>

          <section class="ds-section" id="inputs">
            <div class="ds-section-head">
              <span class="ds-section-index">06</span>
              <div>
                <p class="eyebrow">Components</p>
                <h2>Inputs &amp; controls</h2>
              </div>
              <p>
                Form controls use 8px corners, 1px slate borders, and a clear blue focus ring.
                Labels stay visible and helper text carries the detail.
              </p>
            </div>
            <div class="component-panel input-panel">
              <div class="input-demo-grid">
                <label class="field">
                  <span class="field-label">User ID</span>
                  <span class="field-input">${icon('user')}<input type="text" value="ananya.iyer" readonly /></span>
                  <span class="field-help">Accounts are created by your Admin.</span>
                </label>
                <label class="field">
                  <span class="field-label">Password</span>
                  <span class="field-input">${icon('shield')}<input type="password" value="password" readonly /><button class="field-icon" type="button" aria-label="Show password">${icon('eye')}</button></span>
                  <span class="field-help">Minimum 8 characters.</span>
                </label>
                <label class="field field-error">
                  <span class="field-label">Auto-close time (IST)</span>
                  <span class="field-input">${icon('clock')}<input type="text" value="11:59 PM" readonly />${icon('alert')}</span>
                  <span class="field-help">This must be after the shift end time.</span>
                </label>
                <label class="field">
                  <span class="field-label">Default schedule</span>
                  <span class="field-input field-select"><input type="text" value="Fixed 9:30 AM – 6:30 PM" readonly />${icon('chevron-down')}</span>
                  <span class="field-help">Applies unless overridden by a custom schedule.</span>
                </label>
              </div>
              <div class="control-row">
                <label class="check-control"><span class="fake-checkbox is-checked">${icon('check')}</span> Count absences against leave</label>
                <label class="check-control"><span class="fake-checkbox"></span> Send daily report</label>
                <span class="toggle-control"><span class="fake-toggle"><i></i></span> Prompt to clock in</span>
              </div>
            </div>
          </section>

          <section class="ds-section" id="cards">
            <div class="ds-section-head">
              <span class="ds-section-index">07</span>
              <div>
                <p class="eyebrow">Components</p>
                <h2>Cards &amp; surfaces</h2>
              </div>
              <p>
                Cards use a white surface, 12px radius, a 1px hairline, and a subtle ambient
                shadow. Hierarchy comes from tone, not heavy elevation.
              </p>
            </div>
            <div class="card-demo-grid">
              <article class="ui-card ui-timer-card">
                <div class="ui-card-head">
                  <span class="ui-kicker"><i class="status-dot working"></i> Working</span>
                  <span class="ui-card-action">${icon('sliders')}</span>
                </div>
                <p class="ui-timer">05:42:18 <small>IST</small></p>
                <div class="ui-timer-actions">
                  <button class="btn btn-secondary btn-sm" type="button">Start break</button>
                  <button class="btn btn-primary btn-sm" type="button">Clock out</button>
                </div>
                <div class="ui-progress-row"><span>This week</span><strong>27h 40m / 40h</strong></div>
                <div class="ui-progress"><span style="width:69%"></span></div>
              </article>

              <article class="ui-card ui-stat-card">
                <div class="ui-stat-top">
                  <span class="ui-stat-label">Present</span>
                  <span class="ui-stat-icon">${icon('check-circle')}</span>
                </div>
                <p class="ui-stat-value">03</p>
                <p class="ui-stat-foot">of 4 team members</p>
                <div class="ui-stat-bars"><i style="height:64%"></i><i style="height:86%"></i><i style="height:74%"></i><i style="height:92%"></i><i style="height:58%"></i></div>
              </article>

              <article class="ui-card ui-task-card">
                <div class="ui-task-head">
                  <span class="module-chip">AMS Core</span>
                  <span class="ui-priority high">High</span>
                </div>
                <h3>Implement attendance table pagination</h3>
                <p>Server-side pagination, sticky headers, and search filtering for 100+ records.</p>
                <div class="ui-task-progress"><span style="width:72%"></span></div>
                <div class="ui-task-foot"><span>Due Dec 3</span><span class="ui-avatar">AI</span></div>
              </article>
            </div>
          </section>

          <section class="ds-section" id="badges">
            <div class="ds-section-head">
              <span class="ds-section-index">08</span>
              <div>
                <p class="eyebrow">Components</p>
                <h2>Badges &amp; chips</h2>
              </div>
              <p>
                Pills use a full radius and a soft tinted surface. A dot or icon carries the
                meaning alongside the label.
              </p>
            </div>
            <div class="component-panel badge-panel">
              <div class="badge-demo-row">
                <span class="ui-badge badge-working"><i></i> Working</span>
                <span class="ui-badge badge-break"><i></i> On break</span>
                <span class="ui-badge badge-late"><i></i> Late</span>
                <span class="ui-badge badge-absent"><i></i> Absent</span>
                <span class="ui-badge badge-leave"><i></i> On leave</span>
                <span class="ui-badge badge-review"><i></i> Needs review</span>
              </div>
              <div class="badge-demo-row">
                <span class="ui-badge badge-neutral">Low</span>
                <span class="ui-badge badge-medium">Medium</span>
                <span class="ui-badge badge-high">High</span>
                <span class="ui-badge badge-urgent">Urgent</span>
                <span class="ui-badge badge-solid">2 items</span>
                <span class="ui-badge badge-count">Notifications <b>3</b></span>
              </div>
            </div>
          </section>

          <section class="ds-section" id="navigation">
            <div class="ds-section-head">
              <span class="ds-section-index">09</span>
              <div>
                <p class="eyebrow">Components</p>
                <h2>Navigation</h2>
              </div>
              <p>
                A 240px collapsible sidebar, a 64px sticky top bar, and clear breadcrumbs keep
                orientation consistent across both employee and admin workspaces.
              </p>
            </div>
            <div class="nav-demo-grid">
              <div class="mini-sidebar">
                <div class="mini-sidebar-brand"><span class="brand-mark-mini">${icon('monitor')}</span><span><strong>Likers AMS</strong><small>Admin</small></span></div>
                <div class="mini-nav-item is-active">${icon('grid')} Dashboard</div>
                <div class="mini-nav-item">${icon('user')} Employees</div>
                <div class="mini-nav-item">${icon('check-circle')} Tasks</div>
                <div class="mini-nav-item">${icon('calendar')} Schedules &amp; Shifts</div>
                <div class="mini-nav-item">${icon('chart')} Reports <span class="mini-nav-count">2</span></div>
                <div class="mini-nav-item">${icon('shield')} Audit Log</div>
              </div>
              <div class="nav-demo-right">
                <div class="mini-topbar">
                  <span class="mini-breadcrumb">${icon('home')} <span>/</span> Attendance <span>/</span> Records</span>
                  <span class="mini-avatar">RK</span>
                </div>
                <div class="mini-tabs">
                  <span class="mini-tab is-active">Records</span>
                  <span class="mini-tab">Review queue <b>2</b></span>
                  <span class="mini-tab">Settings</span>
                </div>
                <div class="mini-pagination">
                  <span class="mini-page">Previous</span>
                  <span class="mini-page is-active">1</span>
                  <span class="mini-page">2</span>
                  <span class="mini-page">Next</span>
                </div>
              </div>
            </div>
          </section>

          <section class="ds-section" id="tables">
            <div class="ds-section-head">
              <span class="ds-section-index">10</span>
              <div>
                <p class="eyebrow">Components</p>
                <h2>Tables</h2>
              </div>
              <p>
                Dense data is grouped with clear headers, 1px row dividers, tabular numerals,
                and explicit status labels. Action controls stay restrained.
              </p>
            </div>
            <div class="table-demo">
              <div class="table-demo-head">
                <div><strong>Attendance records</strong><span>Nov 30, 2026</span></div>
                <button class="btn btn-secondary btn-sm" type="button">Export ${icon('download')}</button>
              </div>
              <div class="table-scroll">
                <table>
                  <thead><tr><th>Employee</th><th>Clock in</th><th>Clock out</th><th>Breaks</th><th>Worked</th><th>Status</th></tr></thead>
                  <tbody>
                    <tr><td><span class="table-person"><span class="ui-avatar">AI</span> Ananya Iyer</span></td><td>09:28 AM IST</td><td>06:34 PM IST</td><td>42m</td><td>8h 24m</td><td><span class="ui-badge badge-working"><i></i> Present</span></td></tr>
                    <tr><td><span class="table-person"><span class="ui-avatar">KR</span> Karthik Rao</span></td><td>09:52 AM IST</td><td>06:15 PM IST</td><td>30m</td><td>7h 53m</td><td><span class="ui-badge badge-late"><i></i> Late</span></td></tr>
                    <tr><td><span class="table-person"><span class="ui-avatar">VS</span> Vikram Sharma</span></td><td><span class="table-muted">—</span></td><td><span class="table-muted">—</span></td><td>0m</td><td>0h 00m</td><td><span class="ui-badge badge-review"><i></i> Needs review</span></td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section class="ds-section" id="icons">
            <div class="ds-section-head">
              <span class="ds-section-index">11</span>
              <div>
                <p class="eyebrow">Visual language</p>
                <h2>Material Symbols</h2>
              </div>
              <p>
                The exported screens use Google’s Material Symbols Outlined set. Icons stay
                simple, labelled, and never the only carrier of status.
              </p>
            </div>
            <div class="icon-grid">
              ${iconNames
                .map(
                  ([name, label]) => `
                    <div class="icon-tile">
                      <span class="material-symbols-outlined" aria-hidden="true">${name}</span>
                      <span>${label}</span>
                    </div>
                  `,
                )
                .join('')}
            </div>
          </section>

          <section class="ds-section" id="foundations">
            <div class="ds-section-head">
              <span class="ds-section-index">12</span>
              <div>
                <p class="eyebrow">Foundations</p>
                <h2>Shape, space, motion</h2>
              </div>
              <p>
                A strict 8px grid with a 4px half-step. Cards use 12px radii; inputs and buttons
                use 8px; status pills are fully rounded. Motion stays crisp and purposeful.
              </p>
            </div>
            <div class="foundation-grid">
              <div class="foundation-card">
                <span class="foundation-label">Radius</span>
                <div class="radius-row">
                  <div class="radius-item"><span style="border-radius:4px"></span><small>4px</small></div>
                  <div class="radius-item"><span style="border-radius:8px"></span><small>8px</small></div>
                  <div class="radius-item"><span style="border-radius:12px"></span><small>12px</small></div>
                  <div class="radius-item"><span style="border-radius:16px"></span><small>16px</small></div>
                  <div class="radius-item"><span style="border-radius:999px"></span><small>Full</small></div>
                </div>
              </div>
              <div class="foundation-card">
                <span class="foundation-label">Spacing</span>
                <div class="space-row">
                  <div class="space-item"><i style="width:4px"></i><small>4</small></div>
                  <div class="space-item"><i style="width:8px"></i><small>8</small></div>
                  <div class="space-item"><i style="width:16px"></i><small>16</small></div>
                  <div class="space-item"><i style="width:24px"></i><small>24</small></div>
                  <div class="space-item"><i style="width:32px"></i><small>32</small></div>
                </div>
              </div>
              <div class="foundation-card">
                <span class="foundation-label">Elevation</span>
                <div class="elevation-row">
                  <div class="elevation-sample shadow-1"><small>1px ambient</small></div>
                  <div class="elevation-sample shadow-2"><small>10px overlay</small></div>
                </div>
              </div>
              <div class="foundation-card">
                <span class="foundation-label">Motion</span>
                <div class="motion-rows">
                  <div><span>State change</span><code>120ms · ease-out</code></div>
                  <div><span>Surface enter</span><code>200ms · cubic-bezier</code></div>
                  <div><span>Surface exit</span><code>150ms · cubic-bezier</code></div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <section class="container ds-closing">
          <div>
            <p class="eyebrow"><span class="eyebrow-mark"></span> Ready to see it in context?</p>
            <h2>The tokens become clearer on the screens.</h2>
          </div>
          <a class="btn btn-primary" href="#/gallery">Explore the gallery ${icon('arrow-right')}</a>
        </section>
      </div>
    `,
    mount(root) {
      root.querySelectorAll('[data-copy-color]').forEach((button) => {
        button.addEventListener('click', async () => {
          const value = button.dataset.copyColor;
          try {
            await navigator.clipboard.writeText(value);
            toast(`${value} copied`);
            button.classList.add('is-copied');
            window.setTimeout(() => button.classList.remove('is-copied'), 1400);
          } catch {
            toast(`Colour: ${value}`);
          }
        });
      });

      const navLinks = Array.from(root.querySelectorAll('[data-ds-nav] a'));
      const sections = navLinks
        .map((link) => document.querySelector(link.getAttribute('href')))
        .filter(Boolean);

      const setActive = (id) => {
        navLinks.forEach((link) =>
          link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`),
        );
      };

      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          if (visible) setActive(visible.target.id);
        },
        { rootMargin: '-22% 0px -65% 0px', threshold: [0.01, 0.2, 0.5] },
      );

      sections.forEach((section) => observer.observe(section));
      navLinks.forEach((link) =>
        link.addEventListener('click', (event) => {
          event.preventDefault();
          const id = link.getAttribute('href').slice(1);
          const target = document.getElementById(id);
          setActive(id);
          target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          history.replaceState(null, '', `${window.location.pathname}${window.location.search}#/design-system`);
        }),
      );

      const cleanup = () => {
        if (!document.body.contains(root)) {
          observer.disconnect();
          document.removeEventListener('showcase:route', cleanup);
        }
      };
      document.addEventListener('showcase:route', cleanup);
    },
  };
}
