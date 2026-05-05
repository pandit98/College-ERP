// ==================== DATA ====================
const ROLES = {
  admin: { name: 'Dr. R.K. Sharma', sub: 'University Administrator', av: 'AD', avClass: 'av-admin', badge: 'Admin', badgeClass: 'badge-admin', emoji: '🛡️' },
  faculty: { name: 'Prof. Meena Joshi', sub: 'CSE Department | 12 Subjects', av: 'MJ', avClass: 'av-faculty', badge: 'Faculty', badgeClass: 'badge-faculty', emoji: '👨‍🏫' },
  student: { name: 'Priyashu Tripathi', sub: 'B.Tech CSE | Sem 8', av: 'AS', avClass: 'av-student', badge: 'Student', badgeClass: 'badge-student', emoji: '🎓' },
  parent: { name: 'Mr. Ramesh Sharma', sub: "Aryan's Parent", av: 'RS', avClass: 'av-parent', badge: 'Parent', badgeClass: 'badge-parent', emoji: '👨‍👧' }
};

const NAV_CONFIG = {
  admin: [
    { section: 'Overview', items: [
      { id: 'dashboard', icon: '🏠', label: 'Dashboard' },
      { id: 'analytics', icon: '📊', label: 'Analytics & Reports' },
    ]},
    { section: 'Management', items: [
      { id: 'students', icon: '🎓', label: 'Student Management', badge: '2' },
      { id: 'faculty', icon: '👨‍🏫', label: 'Faculty Management' },
      { id: 'departments', icon: '🏛️', label: 'Departments & Courses' },
      { id: 'attendance', icon: '✅', label: 'Attendance Management' },
      { id: 'fees', icon: '💰', label: 'Fee Management' },
      { id: 'exams', icon: '📝', label: 'Examination Module' },
    ]},
    { section: 'Advanced', items: [
      { id: 'placement', icon: '🏢', label: 'Placement Cell' },
      { id: 'ai', icon: '🤖', label: 'AI Analytics' },
      { id: 'vault', icon: '🗂️', label: 'Document Vault' },
      { id: 'settings', icon: '⚙️', label: 'Settings' },
    ]}
  ],
  faculty: [
    { section: 'Overview', items: [
      { id: 'dashboard', icon: '🏠', label: 'Dashboard' },
    ]},
    { section: 'Teaching', items: [
      { id: 'students', icon: '🎓', label: 'My Students' },
      { id: 'attendance', icon: '✅', label: 'Mark Attendance' },
      { id: 'exams', icon: '📝', label: 'Marks & Exams' },
      { id: 'timetable', icon: '📅', label: 'My Timetable' },
    ]},
    { section: 'Resources', items: [
      { id: 'ai', icon: '🤖', label: 'AI Analytics' },
      { id: 'vault', icon: '🗂️', label: 'Resources' },
    ]}
  ],
  student: [
    { section: 'My Portal', items: [
      { id: 'dashboard', icon: '🏠', label: 'Dashboard' },
      { id: 'profile', icon: '👤', label: 'My Profile' },
    ]},
    { section: 'Academics', items: [
      { id: 'attendance', icon: '✅', label: 'My Attendance' },
      { id: 'exams', icon: '📝', label: 'Results & Marks' },
      { id: 'timetable', icon: '📅', label: 'Timetable' },
      { id: 'fees', icon: '💰', label: 'Fee Portal' },
    ]},
    { section: 'Other', items: [
      { id: 'placement', icon: '🏢', label: 'Placements' },
      { id: 'vault', icon: '🗂️', label: 'My Documents' },
      { id: 'ai', icon: '🤖', label: 'Study Analytics' },
    ]}
  ],
  parent: [
    { section: "Ward's Portal", items: [
      { id: 'dashboard', icon: '🏠', label: 'Overview' },
      { id: 'attendance', icon: '✅', label: 'Attendance Report' },
      { id: 'exams', icon: '📝', label: 'Performance' },
      { id: 'fees', icon: '💰', label: 'Fee Status' },
    ]}
  ]
};

const NOTIFICATIONS = [
  { title: 'Attendance Alert ⚠️', body: 'Your attendance in OS Lab dropped to 68%. Minimum required: 75%', time: '2 hours ago', unread: true },
  { title: 'Fee Reminder 💰', body: 'Semester 5 fee of ₹45,000 is due on Dec 15, 2024', time: '1 day ago', unread: true },
  { title: 'Exam Schedule 📝', body: 'End semester exams starting Dec 10. Download admit card now', time: '2 days ago', unread: false },
  { title: 'Placement Drive 🏢', body: 'TCS is visiting on Dec 5. Eligibility: CGPA ≥ 6.5. Apply now!', time: '3 days ago', unread: false },
  { title: 'Result Published ✅', body: 'Mid-term results for Sem 5 are now available', time: '1 week ago', unread: false },
];

const STUDENTS = [
  { id: 'BBD21CS001', name: 'Aryan Sharma', course: 'B.Tech CSE', sem: 5, cgpa: 8.4, att: 82, status: 'active' },
  { id: 'BBD21CS002', name: 'Priya Gupta', course: 'B.Tech CSE', sem: 5, cgpa: 9.1, att: 91, status: 'active' },
  { id: 'BBD21CS003', name: 'Rahul Verma', course: 'B.Tech CSE', sem: 5, cgpa: 6.8, att: 64, status: 'active' },
  { id: 'BBD21CS004', name: 'Sneha Singh', course: 'B.Tech CSE', sem: 5, cgpa: 7.9, att: 79, status: 'active' },
  { id: 'BBD21EC001', name: 'Karan Patel', course: 'B.Tech ECE', sem: 5, cgpa: 7.2, att: 73, status: 'active' },
  { id: 'BBD21EC002', name: 'Ananya Mishra', course: 'B.Tech ECE', sem: 3, cgpa: 8.8, att: 87, status: 'active' },
  { id: 'BBD21ME001', name: 'Vivek Kumar', course: 'B.Tech ME', sem: 7, cgpa: 6.1, att: 60, status: 'active' },
  { id: 'BBD21CS005', name: 'Riya Dubey', course: 'B.Tech CSE', sem: 5, cgpa: 8.0, att: 76, status: 'active' },
  { id: 'BBD18CS008', name: 'Priyanshu Tripathi', course: 'B.Tech CSE', sem: 8, cgpa: 8.1, att: 88, status: 'active', cv: {
    dob: 'January 10, 2002',
    email: 'himanshu.singh@bbdniit.ac.in',
    phone: '+91 9876543210',
    address: 'Sector 5, Rajendra Nagar, Lucknow, Uttar Pradesh 226010',
    skills: ['C++', 'Python', 'Java', 'JavaScript', 'React.js', 'Node.js', 'SQL', 'MongoDB', 'AWS', 'Docker', 'Git', 'Data Structures & Algorithms'],
    education: [
      { degree: 'B.Tech Computer Science & Engineering', inst: 'Babu Banarasi Das Northern India Institute of Technology, Lucknow', year: '2018–2022', cgpa: '8.1/10' },
      { degree: 'Senior Secondary (12th)', inst: 'Delhi Public School, Lucknow', year: '2017', cgpa: '92%' },
      { degree: 'Secondary (10th)', inst: 'Delhi Public School, Lucknow', year: '2015', cgpa: '94%' }
    ],
    experience: [
      { title: 'Software Engineering Intern', company: 'TCS, Lucknow', period: 'June 2021 – August 2021', desc: 'Developed web applications using React.js and Node.js. Worked on optimization of SQL queries reducing runtime by 35%. Collaborated with team of 5 engineers.' },
      { title: 'Full Stack Developer Intern', company: 'Cognizant, Bangalore', period: 'January 2021 – April 2021', desc: 'Built RESTful APIs with Node.js and Express. Designed responsive UI with React.js. Implemented database with MongoDB.' }
    ],
    projects: [
      { title: 'AI-Based Recommendation System', desc: 'Developed intelligent system using ML to recommend courses and career paths. Tech: Python, TensorFlow, React.js', score: 'A' },
      { title: 'ERP Management System', desc: 'Built complete enterprise resource planning system with student, faculty, and admin modules. Tech: MERN Stack', score: 'A+' },
      { title: 'E-Commerce Platform', desc: 'Created full-stack e-commerce application with payment gateway integration. Tech: React.js, Node.js, MongoDB', score: 'A' }
    ],
    certifications: [
      'AWS Certified Cloud Practitioner (2022)',
      'Google Cloud Associate Cloud Engineer (2021)',
      'Microsoft Azure Fundamentals (2021)'
    ],
    achievements: [
      'Smart India Hackathon 2021 - Top 50 Finalist',
      'National Level Coding Competition - Winner (2021)',
      'Campus Placement: Placed in TCS at 5.5 LPA (Pre-Final Year)',
      'Merit Scholarship Holder - 4 consecutive years'
    ]
  } },
];

const SUBJECTS = ['Data Structures', 'Operating Systems', 'DBMS', 'Computer Networks', 'Software Engg', 'OS Lab', 'DBMS Lab'];
const FACULTY = [
  { id: 'F001', name: 'Dr. Neha Agarwal', dept: 'CSE', subjects: ['Data Structures', 'DBMS'], load: 18, exp: 12 },
  { id: 'F002', name: 'Prof. Sanjay Kumar', dept: 'CSE', subjects: ['Operating Systems', 'CN'], load: 16, exp: 8 },
  { id: 'F003', name: 'Dr. Priyanka Rao', dept: 'ECE', subjects: ['Digital Electronics', 'VLSI'], load: 20, exp: 15 },
  { id: 'F004', name: 'Prof. Amit Singh', dept: 'ME', subjects: ['Thermodynamics', 'Fluid Mech'], load: 14, exp: 6 },
  { id: 'F005', name: 'Dr. Sunita Patel', dept: 'CSE', subjects: ['Software Engg', 'AI/ML'], load: 16, exp: 10 },
];

const MARKS = {
  'Data Structures': { mid: 24, ext: 65, total: 89 },
  'Operating Systems': { mid: 20, ext: 58, total: 78 },
  'DBMS': { mid: 28, ext: 72, total: 100 },
  'Computer Networks': { mid: 22, ext: 61, total: 83 },
  'Software Engg': { mid: 25, ext: 68, total: 93 },
  'OS Lab': { mid: 45, ext: 0, total: 45 },
  'DBMS Lab': { mid: 47, ext: 0, total: 47 },
};

const ATT_DATA = {
  'Data Structures': { present: 34, total: 40 },
  'Operating Systems': { present: 27, total: 40 },
  'DBMS': { present: 38, total: 42 },
  'Computer Networks': { present: 32, total: 38 },
  'Software Engg': { present: 36, total: 40 },
  'OS Lab': { present: 22, total: 30 },
  'DBMS Lab': { present: 26, total: 30 },
};

const COMPANIES = [
  { name: 'TCS', logo: '🔵', role: 'Software Engineer', ctc: '3.5 LPA', eligibility: 'CGPA ≥ 6.0', date: 'Dec 5, 2024', tags: ['Software', 'Service', 'Mass Hiring'] },
  { name: 'Infosys', logo: '🟣', role: 'Systems Engineer', ctc: '4.0 LPA', eligibility: 'CGPA ≥ 6.5', date: 'Dec 8, 2024', tags: ['Software', 'Service'] },
  { name: 'Wipro', logo: '🟡', role: 'Project Engineer', ctc: '3.8 LPA', eligibility: 'CGPA ≥ 6.0', date: 'Dec 12, 2024', tags: ['Software', 'Service'] },
  { name: 'Amazon', logo: '🟠', role: 'SDE-1', ctc: '18 LPA', eligibility: 'CGPA ≥ 7.5', date: 'Dec 18, 2024', tags: ['Product', 'DSA', 'Premium'] },
  { name: 'Microsoft', logo: '⬜', role: 'Software Engineer', ctc: '22 LPA', eligibility: 'CGPA ≥ 8.0', date: 'Jan 5, 2025', tags: ['Product', 'Premium', 'FAANG'] },
  { name: 'Deloitte', logo: '🟢', role: 'Analyst', ctc: '6.5 LPA', eligibility: 'CGPA ≥ 7.0', date: 'Jan 10, 2025', tags: ['Consulting', 'Finance'] },
];

const FEES = [
  { sem: 1, amt: 45000, paid: 45000, status: 'paid', date: 'Aug 2021' },
  { sem: 2, amt: 45000, paid: 45000, status: 'paid', date: 'Jan 2022' },
  { sem: 3, amt: 48000, paid: 48000, status: 'paid', date: 'Jul 2022' },
  { sem: 4, amt: 48000, paid: 48000, status: 'paid', date: 'Jan 2023' },
  { sem: 5, amt: 50000, paid: 0, status: 'pending', date: 'Due: Dec 15, 2024' },
  { sem: 6, amt: 50000, paid: 0, status: 'pending', date: 'Jan 2025' },
  { sem: 7, amt: 52000, paid: 0, status: 'pending', date: 'Jul 2025' },
  { sem: 8, amt: 52000, paid: 0, status: 'pending', date: 'Jan 2026' },
];

// ==================== STATE ====================
let currentRole = 'student';
let currentPage = 'dashboard';
let chartInstances = {};

// ==================== INIT ====================
function init() {
  populateNotifications();
}

function populateNotifications() {
  const list = document.getElementById('notifList');
  list.innerHTML = NOTIFICATIONS.map(n => `
    <div class="notif-item ${n.unread ? 'unread' : ''}">
      <div class="n-title">${n.title}</div>
      <div class="n-body">${n.body}</div>
      <div class="n-time">${n.time}</div>
    </div>
  `).join('');
}

// ==================== LOGIN ====================
function loginTab(t) {
  document.querySelectorAll('.login-tab').forEach((el, i) => el.classList.toggle('active', (t === 'email' ? i === 0 : i === 1)));
  document.getElementById('emailForm').style.display = t === 'email' ? 'flex' : 'none';
  document.getElementById('otpForm').style.display = t === 'otp' ? 'flex' : 'none';
}

function quickLogin(role) {
  currentRole = role;
  launchApp();
}

function doLogin() {
  const r = document.getElementById('roleSelect');
  currentRole = r ? r.value : 'student';
  launchApp();
}

function launchApp() {
  document.getElementById('loginPage').style.display = 'none';
  document.getElementById('mainApp').style.display = 'flex';
  updateRoleUI();
  buildNav();
  navigateTo('dashboard');
}

function logout() {
  if (confirm('Sign out of BBDNIIT ERP?')) {
    destroyAllCharts();
    document.getElementById('mainApp').style.display = 'none';
    document.getElementById('loginPage').style.display = 'flex';
    currentRole = 'student';
  }
}

// ==================== ROLE ====================
function updateRoleUI() {
  const r = ROLES[currentRole];
  const av = document.getElementById('sideAvatar');
  av.textContent = r.av;
  av.className = `avatar ${r.avClass}`;
  document.getElementById('sideName').textContent = r.name;
  document.getElementById('sideRole').textContent = r.sub;
  const badge = document.getElementById('sideBadge');
  badge.textContent = r.badge;
  badge.className = `role-badge ${r.badgeClass}`;
  document.getElementById('pageSubtitle').textContent = `Welcome back, ${r.name.split(' ')[1] || r.name.split(' ')[0]} ${r.emoji}`;
}

function toggleRoleSelector() {
  document.getElementById('roleSelector').classList.toggle('open');
}

function switchRole(role) {
  currentRole = role;
  document.getElementById('roleSelector').classList.remove('open');
  updateRoleUI();
  buildNav();
  navigateTo('dashboard');
}

// ==================== NAV ====================
function buildNav() {
  const nav = document.getElementById('navMenu');
  const cfg = NAV_CONFIG[currentRole] || NAV_CONFIG.student;
  nav.innerHTML = cfg.map(section => `
    <div class="nav-section">
      <div class="nav-section-title">${section.section}</div>
      ${section.items.map(item => `
        <div class="nav-item ${item.id === currentPage ? 'active' : ''}" id="nav-${item.id}" onclick="navigateTo('${item.id}')">
          <span class="nav-icon">${item.icon}</span>
          <span>${item.label}</span>
          ${item.badge ? `<span class="nav-badge">${item.badge}</span>` : ''}
        </div>
      `).join('')}
    </div>
  `).join('');
}

function navigateTo(page) {
  currentPage = page;
  document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
  const navEl = document.getElementById(`nav-${page}`);
  if (navEl) navEl.classList.add('active');

  const pageTitles = {
    dashboard: ['Dashboard', ''],
    analytics: ['Analytics & Reports', 'University-wide insights'],
    students: ['Student Management', 'View and manage all students'],
    faculty: ['Faculty Management', 'Staff and workload overview'],
    departments: ['Departments', 'Courses and branch management'],
    attendance: ['Attendance', 'Subject-wise attendance tracking'],
    fees: ['Fee Management', 'Semester fee structure and payments'],
    exams: ['Examinations', 'Results, marks and CGPA'],
    placement: ['Placement Cell', 'Campus recruitment and job matching'],
    ai: ['AI Analytics', 'Predictive performance insights'],
    vault: ['Document Vault', 'Secure document storage'],
    timetable: ['Timetable', 'Class schedule'],
    profile: ['My Profile', 'Student information'],
    settings: ['Settings', 'System configuration'],
  };
  const [title, sub] = pageTitles[page] || ['Page', ''];
  document.getElementById('pageTitle').textContent = title;
  document.getElementById('pageSubtitle').textContent = sub || `Welcome back, ${ROLES[currentRole].name.split(' ')[1]} ${ROLES[currentRole].emoji}`;

  destroyAllCharts();
  const content = document.getElementById('contentArea');
  content.innerHTML = renderPage(page);
  setTimeout(() => initCharts(page), 100);
}

// ==================== PAGE RENDERER ====================
function renderPage(page) {
  switch(page) {
    case 'dashboard': return renderDashboard();
    case 'students': return renderStudents();
    case 'faculty': return renderFaculty();
    case 'attendance': return renderAttendance();
    case 'fees': return renderFees();
    case 'exams': return renderExams();
    case 'placement': return renderPlacement();
    case 'ai': return renderAI();
    case 'vault': return renderVault();
    case 'timetable': return renderTimetable();
    case 'profile': return renderProfile();
    case 'analytics': return renderAnalytics();
    default: return `<div style="padding:40px;text-align:center;color:var(--text2);">🚧 Module coming soon</div>`;
  }
}

// ==================== DASHBOARD ====================
function renderDashboard() {
  if (currentRole === 'admin') return renderAdminDashboard();
  if (currentRole === 'faculty') return renderFacultyDashboard();
  if (currentRole === 'parent') return renderParentDashboard();
  return renderStudentDashboard();
}

function renderAdminDashboard() {
  return `
  <div class="stats-grid">
    <div class="stat-card blue"><div class="stat-label">Total Students</div><div class="stat-value" style="color:#818cf8">4,872</div><div class="stat-change up">↑ 12% this year</div><div class="stat-icon">🎓</div></div>
    <div class="stat-card purple"><div class="stat-label">Faculty Members</div><div class="stat-value" style="color:#c084fc">186</div><div class="stat-change up">↑ 4 new</div><div class="stat-icon">👨‍🏫</div></div>
    <div class="stat-card cyan"><div class="stat-label">Avg Attendance</div><div class="stat-value" style="color:#22d3ee">78%</div><div class="stat-change down">↓ 2% vs last month</div><div class="stat-icon">✅</div></div>
    <div class="stat-card green"><div class="stat-label">Fee Collected</div><div class="stat-value" style="color:#34d399">₹2.4Cr</div><div class="stat-change up">↑ 18% YoY</div><div class="stat-icon">💰</div></div>
  </div>
  <div class="quick-actions">
    <div class="qa-card" onclick="navigateTo('students')"><div class="qa-icon">➕</div><div class="qa-label">Add Student</div></div>
    <div class="qa-card" onclick="navigateTo('attendance')"><div class="qa-icon">✅</div><div class="qa-label">Mark Attendance</div></div>
    <div class="qa-card" onclick="navigateTo('fees')"><div class="qa-icon">💳</div><div class="qa-label">Fee Collection</div></div>
    <div class="qa-card" onclick="navigateTo('exams')"><div class="qa-icon">📝</div><div class="qa-label">Exam Results</div></div>
  </div>
  <div class="grid-65-35">
    <div class="card">
      <div class="card-header"><h3>📊 Enrollment Trend</h3><button class="btn-secondary" style="font-size:11px;height:28px;padding:0 10px;">Export</button></div>
      <div class="card-body"><div class="chart-wrap"><canvas id="enrollChart"></canvas></div></div>
    </div>
    <div class="card">
      <div class="card-header"><h3>🏛️ Branch Distribution</h3></div>
      <div class="card-body"><div class="chart-wrap"><canvas id="branchChart"></canvas></div></div>
    </div>
  </div>
  <div class="grid-2">
    <div class="card">
      <div class="card-header"><h3>⚠️ At-Risk Students</h3><span class="status s-absent">3 Critical</span></div>
      <div class="card-body">
        ${[{n:'Vivek Kumar',r:'Attendance: 60% | CGPA: 6.1',l:'high'},{n:'Rahul Verma',r:'Attendance: 64% | CGPA: 6.8',l:'high'},{n:'Rohan Tiwari',r:'Attendance: 70% | CGPA: 7.0',l:'med'},{n:'Neha Jha',r:'Attendance: 72% | Pending fees',l:'med'}].map(s=>`
          <div class="risk-item">
            <div class="risk-level risk-${s.l}"></div>
            <div>
              <div style="font-size:13px;font-weight:500;">${s.n}</div>
              <div style="font-size:11px;color:var(--text2);">${s.r}</div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
    <div class="card">
      <div class="card-header"><h3>📰 Announcements</h3><button class="btn-secondary" style="font-size:11px;height:28px;padding:0 10px;" onclick="openModal('New Announcement','Create a new announcement for all users')">+ New</button></div>
      <div class="card-body">
        ${[{t:'End Sem Exam Schedule Released',m:'2 hours ago',c:'#4f6ef7'},{t:'Winter Vacations: Dec 25 – Jan 2',m:'1 day ago',c:'#10b981'},{t:'Placement Drive – TCS on Dec 5',m:'2 days ago',c:'#f59e0b'},{t:'Fee Deadline Extended to Dec 20',m:'3 days ago',c:'#ef4444'}].map(a=>`
          <div class="feed-item"><div class="feed-dot" style="background:${a.c}"></div><div class="feed-content"><div class="title">${a.t}</div><div class="meta">${a.m}</div></div></div>
        `).join('')}
      </div>
    </div>
  </div>`;
}

function renderStudentDashboard() {
  const totalAtt = Object.values(ATT_DATA).reduce((s,v) => ({p: s.p+v.present, t: s.t+v.total}), {p:0,t:0});
  const attPct = Math.round(totalAtt.p/totalAtt.t*100);
  const radius = 54, circ = 2*Math.PI*radius;
  const dash = (attPct/100)*circ;
  const color = attPct >= 75 ? '#10b981' : attPct >= 65 ? '#f59e0b' : '#ef4444';

  return `
  <div class="stats-grid">
    <div class="stat-card blue"><div class="stat-label">CGPA</div><div class="stat-value" style="color:#818cf8">8.42</div><div class="stat-change up">↑ 0.2 this sem</div><div class="stat-icon">🏆</div></div>
    <div class="stat-card cyan"><div class="stat-label">Attendance</div><div class="stat-value" style="color:#22d3ee">${attPct}%</div><div class="stat-change ${attPct>=75?'up':'down'}">${attPct>=75?'✓ Safe':'⚠ Below 75%'}</div><div class="stat-icon">✅</div></div>
    <div class="stat-card purple"><div class="stat-label">Pending Fees</div><div class="stat-value" style="color:#c084fc">₹50K</div><div class="stat-change down">Due Dec 15</div><div class="stat-icon">💰</div></div>
    <div class="stat-card green"><div class="stat-label">Backlogs</div><div class="stat-value" style="color:#34d399">0</div><div class="stat-change up">All Clear ✓</div><div class="stat-icon">📝</div></div>
  </div>
  <div class="grid-65-35">
    <div class="card">
      <div class="card-header"><h3>📈 Semester-wise Performance</h3></div>
      <div class="card-body"><div class="chart-wrap"><canvas id="perfChart"></canvas></div></div>
    </div>
    <div class="card">
      <div class="card-header"><h3>📊 Subject Attendance</h3></div>
      <div class="card-body">
        <div class="att-circle-wrap">
          <div class="att-circle">
            <svg viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="${radius}" fill="none" stroke="var(--bg4)" stroke-width="10"/>
              <circle cx="60" cy="60" r="${radius}" fill="none" stroke="${color}" stroke-width="10" stroke-dasharray="${dash} ${circ}" stroke-linecap="round"/>
            </svg>
            <div class="att-circle-label"><span class="pct" style="color:${color}">${attPct}%</span><span class="sub">Overall</span></div>
          </div>
        </div>
        ${SUBJECTS.map(s => {
          const d = ATT_DATA[s]; const p = Math.round(d.present/d.total*100);
          const c = p>=75?'pf-green':p>=65?'pf-amber':'pf-red';
          return `<div style="margin-bottom:10px;"><div style="display:flex;justify-content:space-between;margin-bottom:4px;"><span style="font-size:12px;">${s}</span><span style="font-size:12px;font-weight:500;">${p}%</span></div><div class="progress-bar"><div class="progress-fill ${c}" style="width:${p}%"></div></div></div>`;
        }).join('')}
      </div>
    </div>
  </div>
  <div class="grid-2">
    <div class="card">
      <div class="card-header"><h3>📅 Today's Schedule</h3></div>
      <div class="card-body">
        ${[{t:'9:00','s':'Data Structures','r':'L-101','f':'Dr. Neha Agarwal'},{t:'11:00',s:'DBMS',r:'L-205',f:'Dr. Neha Agarwal'},{t:'2:00',s:'OS Lab',r:'Lab-3',f:'Prof. Sanjay Kumar'},{t:'4:00',s:'Software Engg',r:'L-104',f:'Dr. Sunita Patel'}].map(c=>`
          <div style="display:flex;gap:12px;padding:10px 0;border-bottom:1px solid var(--border);">
            <div style="font-size:11px;color:var(--text3);min-width:44px;padding-top:2px;">${c.t} AM</div>
            <div style="flex:1;">
              <div style="font-size:13px;font-weight:500;">${c.s}</div>
              <div style="font-size:11px;color:var(--text2);">${c.r} • ${c.f}</div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
    <div class="card">
      <div class="card-header"><h3>🚨 Safety & Emergency</h3></div>
      <div class="card-body">
        <p style="font-size:12px;color:var(--text2);margin-bottom:16px;">In case of emergency, trigger the panic button to alert campus security with your live location.</p>
        <button class="panic-btn" style="width:100%;justify-content:center;margin-bottom:12px;" onclick="triggerPanic()">🆘 EMERGENCY PANIC BUTTON</button>
        <div class="geo-map" style="margin-top:8px;">
          <div class="geo-pulse"><div class="geo-dot"></div></div>
          <div style="position:absolute;bottom:8px;left:50%;transform:translateX(-50%);font-size:10px;color:var(--text2);white-space:nowrap;">📍 BBDU Campus, Lucknow</div>
        </div>
      </div>
    </div>
  </div>`;
}

function renderFacultyDashboard() {
  return `
  <div class="stats-grid">
    <div class="stat-card blue"><div class="stat-label">My Students</div><div class="stat-value" style="color:#818cf8">124</div><div class="stat-icon">🎓</div></div>
    <div class="stat-card cyan"><div class="stat-label">Avg Class Attendance</div><div class="stat-value" style="color:#22d3ee">76%</div><div class="stat-icon">✅</div></div>
    <div class="stat-card purple"><div class="stat-label">Subjects This Sem</div><div class="stat-value" style="color:#c084fc">4</div><div class="stat-icon">📚</div></div>
    <div class="stat-card green"><div class="stat-label">Weekly Load</div><div class="stat-value" style="color:#34d399">18h</div><div class="stat-icon">⏱️</div></div>
  </div>
  <div class="grid-2">
    <div class="card">
      <div class="card-header"><h3>📋 My Subjects</h3></div>
      <div class="card-body">
        ${[{s:'Data Structures',cls:'B.Tech CSE-5A',n:62,att:78},{s:'DBMS',cls:'B.Tech CSE-5B',n:58,att:82},{s:'Operating Systems',cls:'B.Tech CSE-5A',n:62,att:71},{s:'DBMS Lab',cls:'B.Tech CSE-5A',n:30,att:90}].map(s=>`
          <div style="padding:10px 0;border-bottom:1px solid var(--border);">
            <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
              <div><div style="font-size:13px;font-weight:500;">${s.s}</div><div style="font-size:11px;color:var(--text2);">${s.cls} • ${s.n} students</div></div>
              <span style="font-size:13px;font-weight:600;color:${s.att>=75?'var(--green)':'var(--amber)'};">${s.att}%</span>
            </div>
            <div class="progress-bar"><div class="progress-fill ${s.att>=75?'pf-green':'pf-amber'}" style="width:${s.att}%"></div></div>
          </div>
        `).join('')}
      </div>
    </div>
    <div class="card">
      <div class="card-header"><h3>📊 Class Performance</h3></div>
      <div class="card-body"><div class="chart-wrap"><canvas id="classChart"></canvas></div></div>
    </div>
  </div>`;
}

function renderParentDashboard() {
  return `
  <div style="padding:16px;background:rgba(79,110,247,.08);border:1px solid rgba(79,110,247,.2);border-radius:var(--radius);margin-bottom:20px;display:flex;align-items:center;gap:12px;">
    <div class="avatar av-student" style="width:44px;height:44px;font-size:16px;">AS</div>
    <div>
      <div style="font-size:15px;font-weight:600;">Aryan Sharma</div>
      <div style="font-size:12px;color:var(--text2);">B.Tech CSE (Hons.) | Semester 5 | Roll No: BBD21CS001</div>
    </div>
    <span class="status s-active" style="margin-left:auto;">Enrolled</span>
  </div>
  <div class="stats-grid">
    <div class="stat-card blue"><div class="stat-label">Current CGPA</div><div class="stat-value" style="color:#818cf8">8.42</div><div class="stat-change up">↑ Good standing</div><div class="stat-icon">🏆</div></div>
    <div class="stat-card cyan"><div class="stat-label">Attendance</div><div class="stat-value" style="color:#22d3ee">78%</div><div class="stat-change up">✓ Above 75%</div><div class="stat-icon">✅</div></div>
    <div class="stat-card purple"><div class="stat-label">Fee Pending</div><div class="stat-value" style="color:#c084fc">₹50K</div><div class="stat-change down">Due Dec 15</div><div class="stat-icon">💰</div></div>
    <div class="stat-card green"><div class="stat-label">Backlogs</div><div class="stat-value" style="color:#34d399">0</div><div class="stat-change up">All clear ✓</div><div class="stat-icon">📝</div></div>
  </div>
  <div class="grid-2">
    <div class="card">
      <div class="card-header"><h3>📊 Performance Overview</h3></div>
      <div class="card-body"><div class="chart-wrap"><canvas id="parentPerf"></canvas></div></div>
    </div>
    <div class="card">
      <div class="card-header"><h3>📰 Recent Activity</h3></div>
      <div class="card-body">
        ${[{t:'Mid-term Results: CGPA 8.42',m:'Nov 20, 2024',c:'#10b981'},{t:'Attendance Warning: OS Lab (68%)',m:'Nov 18, 2024',c:'#f59e0b'},{t:'Fee Reminder: ₹50,000 due',m:'Nov 15, 2024',c:'#ef4444'},{t:'Placement Eligible: TCS Drive',m:'Nov 10, 2024',c:'#4f6ef7'}].map(a=>`
          <div class="feed-item"><div class="feed-dot" style="background:${a.c}"></div><div class="feed-content"><div class="title">${a.t}</div><div class="meta">${a.m}</div></div></div>
        `).join('')}
      </div>
    </div>
  </div>`;
}

// ==================== STUDENTS ====================
function renderStudents() {
  return `
  <div class="card">
    <div class="card-header">
      <h3>🎓 Student Database</h3>
      <div style="display:flex;gap:8px;">
        <div class="search-bar" style="width:200px;"><span>🔍</span><input type="text" placeholder="Search students..." id="stuSearch" oninput="filterStudents()"></div>
        <button class="btn-primary" onclick="openModal('Add New Student','Fill in student details to enroll')">+ Add Student</button>
      </div>
    </div>
    <div class="table-wrap">
      <table id="stuTable">
        <thead><tr><th>Enrollment No.</th><th>Student Name</th><th>Course</th><th>Sem</th><th>CGPA</th><th>Attendance</th><th>Status</th><th>Action</th></tr></thead>
        <tbody id="stuBody">${renderStudentRows(STUDENTS)}</tbody>
      </table>
    </div>
  </div>`;
}

function renderStudentRows(arr) {
  return arr.map(s => `
    <tr>
      <td style="font-family:monospace;font-size:12px;">${s.id}</td>
      <td><div class="td-name">${s.name}</div></td>
      <td><div class="td-secondary">${s.course}</div></td>
      <td>${s.sem}</td>
      <td><span style="font-weight:600;color:${s.cgpa>=8?'var(--green)':s.cgpa>=7?'var(--amber)':'var(--red)'};">${s.cgpa}</span></td>
      <td>
        <div style="display:flex;align-items:center;gap:8px;">
          <div class="progress-bar" style="width:60px;"><div class="progress-fill ${s.att>=75?'pf-green':s.att>=65?'pf-amber':'pf-red'}" style="width:${s.att}%"></div></div>
          <span style="font-size:12px;">${s.att}%</span>
        </div>
      </td>
      <td><span class="status s-active">Active</span></td>
      <td><button class="btn-secondary" style="font-size:11px;height:28px;padding:0 10px;" onclick="openModal('Student Profile','${s.name} — ${s.id}')">View</button></td>
    </tr>
  `).join('');
}

function filterStudents() {
  const q = document.getElementById('stuSearch').value.toLowerCase();
  const filtered = STUDENTS.filter(s => s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q) || s.course.toLowerCase().includes(q));
  document.getElementById('stuBody').innerHTML = renderStudentRows(filtered);
}

// ==================== FACULTY ====================
function renderFaculty() {
  return `
  <div class="card">
    <div class="card-header"><h3>👨‍🏫 Faculty Directory</h3><button class="btn-primary" onclick="openModal('Add Faculty','Enter faculty member details')">+ Add Faculty</button></div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>ID</th><th>Name</th><th>Department</th><th>Subjects</th><th>Weekly Load</th><th>Experience</th><th>Action</th></tr></thead>
        <tbody>${FACULTY.map(f=>`
          <tr>
            <td style="font-family:monospace;font-size:12px;">${f.id}</td>
            <td class="td-name">${f.name}</td>
            <td><span class="status s-active">${f.dept}</span></td>
            <td><div style="font-size:12px;color:var(--text2);">${f.subjects.join(', ')}</div></td>
            <td>
              <div style="display:flex;align-items:center;gap:8px;">
                <div class="progress-bar" style="width:60px;"><div class="progress-fill pf-blue" style="width:${f.load/24*100}%"></div></div>
                <span style="font-size:12px;">${f.load}h</span>
              </div>
            </td>
            <td>${f.exp} years</td>
            <td><button class="btn-secondary" style="font-size:11px;height:28px;padding:0 10px;">View</button></td>
          </tr>
        `).join('')}</tbody>
      </table>
    </div>
  </div>`;
}

// ==================== ATTENDANCE ====================
function renderAttendance() {
  if (currentRole === 'faculty' || currentRole === 'admin') return renderMarkAttendance();
  return renderStudentAttendance();
}

function renderStudentAttendance() {
  return `
  <div class="module-tabs">
    <button class="tab-btn active" onclick="switchTab(this,'att-overview')">📊 Overview</button>
    <button class="tab-btn" onclick="switchTab(this,'att-details')">📋 Detailed</button>
    <button class="tab-btn" onclick="switchTab(this,'att-geo')">📍 Geo-Fencing</button>
    <button class="tab-btn" onclick="switchTab(this,'att-face')">👤 Face Scan</button>
  </div>
  <div id="att-overview" class="tab-content active">
    <div class="grid-2">
      <div class="card">
        <div class="card-header"><h3>Subject-wise Attendance</h3></div>
        <div class="card-body">
          ${SUBJECTS.map(s=>{const d=ATT_DATA[s];const p=Math.round(d.present/d.total*100);const c=p>=75?'pf-green':p>=65?'pf-amber':'pf-red';const sc=p>=75?'s-present':p>=65?'s-late':'s-absent';return `
            <div style="padding:12px 0;border-bottom:1px solid var(--border);">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                <span style="font-size:13px;font-weight:500;">${s}</span>
                <div style="display:flex;align-items:center;gap:8px;">
                  <span style="font-size:12px;color:var(--text2);">${d.present}/${d.total}</span>
                  <span class="status ${sc}">${p}%</span>
                </div>
              </div>
              <div class="progress-bar"><div class="progress-fill ${c}" style="width:${p}%"></div></div>
              ${p<75?`<div style="font-size:11px;color:var(--red);margin-top:4px;">⚠ Need ${Math.ceil(d.total*0.75)-d.present} more classes</div>`:''}
            </div>
          `;}).join('')}
        </div>
      </div>
      <div class="card">
        <div class="card-header"><h3>📈 Attendance Trend</h3></div>
        <div class="card-body"><div class="chart-wrap"><canvas id="attTrendChart"></canvas></div></div>
      </div>
    </div>
  </div>
  <div id="att-details" class="tab-content">
    <div class="card">
      <div class="card-header"><h3>📋 Attendance Log</h3><select style="background:var(--bg3);border:1px solid var(--border);border-radius:6px;padding:6px 10px;color:var(--text);font-size:12px;"><option>All Subjects</option>${SUBJECTS.map(s=>`<option>${s}</option>`).join('')}</select></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Date</th><th>Subject</th><th>Status</th><th>Lecture No.</th></tr></thead>
          <tbody>${[['Nov 25','Data Structures','present',38],['Nov 25','DBMS','present',40],['Nov 24','Operating Systems','absent',36],['Nov 24','CN','present',32],['Nov 23','Software Engg','present',35],['Nov 23','OS Lab','late',20],['Nov 22','DBMS Lab','present',25]].map(([d,s,st,l])=>`
            <tr><td>${d}, 2024</td><td>${s}</td><td><span class="status s-${st}">${st.charAt(0).toUpperCase()+st.slice(1)}</span></td><td>Lecture ${l}</td></tr>
          `).join('')}</tbody>
        </table>
      </div>
    </div>
  </div>
  <div id="att-geo" class="tab-content">
    <div class="grid-2">
      <div class="card">
        <div class="card-header"><h3>📍 Geo-Fencing Attendance</h3></div>
        <div class="card-body">
          <p style="font-size:13px;color:var(--text2);margin-bottom:16px;">Attendance can only be marked within the BBDU campus boundary (500m radius).</p>
          <div class="geo-map" style="margin-bottom:16px;">
            <div class="geo-pulse"><div class="geo-dot"></div></div>
            <div style="position:absolute;top:8px;left:8px;font-size:10px;background:rgba(16,185,129,.2);color:var(--green);padding:3px 8px;border-radius:10px;">✓ Inside Campus</div>
            <div style="position:absolute;bottom:8px;left:50%;transform:translateX(-50%);font-size:10px;color:var(--text2);white-space:nowrap;">📍 Lat: 26.8467°N | Lon: 80.9462°E</div>
          </div>
          <button class="btn-primary" style="width:100%;justify-content:center;" onclick="markGeoAttendance()">📍 Mark Attendance (GPS)</button>
        </div>
      </div>
      <div class="card">
        <div class="card-header"><h3>ℹ️ Campus Boundary</h3></div>
        <div class="card-body">
          <div style="padding:12px;background:var(--bg3);border-radius:var(--radius2);margin-bottom:12px;">
            <div style="font-size:12px;color:var(--text2);margin-bottom:4px;">Campus Center</div>
            <div style="font-size:13px;font-weight:500;">BBDU, Lucknow, UP</div>
          </div>
          <div style="padding:12px;background:var(--bg3);border-radius:var(--radius2);margin-bottom:12px;">
            <div style="font-size:12px;color:var(--text2);margin-bottom:4px;">Geofence Radius</div>
            <div style="font-size:13px;font-weight:500;color:var(--green);">500 meters ✓</div>
          </div>
          <div style="padding:12px;background:rgba(16,185,129,.08);border:1px solid rgba(16,185,129,.2);border-radius:var(--radius2);">
            <div style="font-size:12px;color:var(--green);font-weight:500;">✓ You are currently inside campus</div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div id="att-face" class="tab-content">
    <div class="grid-2">
      <div class="card">
        <div class="card-header"><h3>👤 Face Recognition Attendance</h3></div>
        <div class="card-body">
          <p style="font-size:13px;color:var(--text2);margin-bottom:16px;">Use your webcam to mark attendance automatically. Prevents proxy attendance.</p>
          <div class="face-scan-container">
            <div class="face-scan-box">😊<div class="scan-line"></div></div>
            <p style="font-size:12px;color:var(--text2);margin-bottom:16px;">Position your face in the frame</p>
            <button class="btn-primary" style="justify-content:center;" onclick="simulateFaceScan()">📸 Scan Face & Mark Attendance</button>
          </div>
        </div>
      </div>
      <div class="card">
        <div class="card-header"><h3>📊 Recognition Stats</h3></div>
        <div class="card-body">
          ${[['Accuracy Rate','99.2%','var(--green)'],['Avg Scan Time','1.4 sec','var(--accent3)'],['Anti-Spoof','Enabled','var(--green)'],['Last Scanned','Today 9:02 AM','var(--text)']].map(([l,v,c])=>`
            <div style="display:flex;justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--border);">
              <span style="font-size:13px;color:var(--text2);">${l}</span>
              <span style="font-size:13px;font-weight:500;color:${c};">${v}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  </div>`;
}

function renderMarkAttendance() {
  const today = new Date().toLocaleDateString('en-IN', {weekday:'long', year:'numeric', month:'long', day:'numeric'});
  return `
  <div class="card" style="margin-bottom:16px;">
    <div class="card-header"><h3>✅ Mark Attendance — ${today}</h3><button class="btn-primary" onclick="submitAttendance()">✓ Submit Attendance</button></div>
    <div style="padding:12px 20px;background:var(--bg3);border-bottom:1px solid var(--border);display:flex;gap:12px;">
      <select style="background:var(--bg2);border:1px solid var(--border);border-radius:6px;padding:8px 12px;color:var(--text);font-size:13px;">${SUBJECTS.map(s=>`<option>${s}</option>`).join('')}</select>
      <select style="background:var(--bg2);border:1px solid var(--border);border-radius:6px;padding:8px 12px;color:var(--text);font-size:13px;"><option>B.Tech CSE-5A</option><option>B.Tech CSE-5B</option></select>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Roll No.</th><th>Student Name</th><th>Present</th><th>Absent</th><th>Late</th></tr></thead>
        <tbody>${STUDENTS.map((s,i)=>`
          <tr>
            <td style="font-family:monospace;font-size:12px;">${s.id}</td>
            <td class="td-name">${s.name}</td>
            <td><input type="radio" name="att${i}" value="present" ${i%5!==2?'checked':''} style="accent-color:var(--green);transform:scale(1.3);"></td>
            <td><input type="radio" name="att${i}" value="absent" ${i%5===2?'checked':''} style="accent-color:var(--red);transform:scale(1.3);"></td>
            <td><input type="radio" name="att${i}" value="late" style="accent-color:var(--amber);transform:scale(1.3);"></td>
          </tr>
        `).join('')}</tbody>
      </table>
    </div>
  </div>`;
}

// ==================== FEES ====================
function renderFees() {
  const paid = FEES.filter(f=>f.status==='paid').reduce((s,f)=>s+f.paid,0);
  const total = FEES.reduce((s,f)=>s+f.amt,0);
  return `
  <div class="stats-grid">
    <div class="stat-card green"><div class="stat-label">Total Paid</div><div class="stat-value" style="color:#34d399;font-size:24px;">₹${(paid/1000).toFixed(0)}K</div><div class="stat-icon">✅</div></div>
    <div class="stat-card purple"><div class="stat-label">Total Pending</div><div class="stat-value" style="color:#c084fc;font-size:24px;">₹${((total-paid)/1000).toFixed(0)}K</div><div class="stat-icon">⏳</div></div>
    <div class="stat-card blue"><div class="stat-label">Total Programme Fee</div><div class="stat-value" style="color:#818cf8;font-size:24px;">₹${(total/1000).toFixed(0)}K</div><div class="stat-icon">🏫</div></div>
    <div class="stat-card cyan"><div class="stat-label">Semesters Cleared</div><div class="stat-value" style="color:#22d3ee">4/8</div><div class="stat-icon">📊</div></div>
  </div>
  <div class="grid-65-35">
    <div class="card">
      <div class="card-header"><h3>💰 Semester Fee Structure</h3></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Semester</th><th>Fee Amount</th><th>Status</th><th>Date</th><th>Action</th></tr></thead>
          <tbody>${FEES.map(f=>`
            <tr>
              <td>Semester ${f.sem}</td>
              <td>₹${f.amt.toLocaleString('en-IN')}</td>
              <td><span class="status s-${f.status}">${f.status.charAt(0).toUpperCase()+f.status.slice(1)}</span></td>
              <td style="font-size:12px;color:var(--text2);">${f.date}</td>
              <td>${f.status==='paid'?`<button class="btn-secondary" style="font-size:11px;height:28px;padding:0 10px;" onclick="downloadReceipt(${f.sem})">🧾 Receipt</button>`:`<button class="btn-primary" style="font-size:11px;height:28px;padding:0 10px;" onclick="payFee(${f.sem},${f.amt})">💳 Pay Now</button>`}</td>
            </tr>
          `).join('')}</tbody>
        </table>
      </div>
    </div>
    <div class="card">
      <div class="card-header"><h3>📊 Payment Overview</h3></div>
      <div class="card-body">
        <div class="chart-wrap"><canvas id="feeChart"></canvas></div>
        <div style="margin-top:16px;padding:14px;background:rgba(16,185,129,.08);border:1px solid rgba(16,185,129,.2);border-radius:var(--radius2);">
          <div style="font-size:12px;color:var(--green);font-weight:600;margin-bottom:4px;">🔒 Razorpay Secured</div>
          <div style="font-size:11px;color:var(--text2);">All payments processed through Razorpay PCI-DSS compliant gateway</div>
        </div>
      </div>
    </div>
  </div>`;
}

// ==================== EXAMS ====================
function renderExams() {
  return `
  <div class="module-tabs">
    <button class="tab-btn active" onclick="switchTab(this,'ex-marks')">📝 Marks</button>
    <button class="tab-btn" onclick="switchTab(this,'ex-cgpa')">🏆 CGPA/SGPA</button>
    <button class="tab-btn" onclick="switchTab(this,'ex-schedule')">📅 Schedule</button>
    ${currentRole==='admin'||currentRole==='faculty'?`<button class="tab-btn" onclick="switchTab(this,'ex-entry')">📋 Entry</button>`:''}
  </div>
  <div id="ex-marks" class="tab-content active">
    <div class="card">
      <div class="card-header"><h3>📝 Semester 5 Marks — Aryan Sharma</h3><button class="btn-primary" onclick="downloadReport()">⬇ Download Report Card</button></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Subject</th><th>Mid-Term (30)</th><th>External (70)</th><th>Total (100)</th><th>Grade</th><th>Result</th></tr></thead>
          <tbody>${Object.entries(MARKS).map(([s,m])=>{
            const isLab = s.includes('Lab');
            const grade = m.total>=90?'O':m.total>=80?'A+':m.total>=70?'A':m.total>=60?'B+':m.total>=50?'B':'F';
            const pass = m.total >= (isLab?40:45);
            return `<tr>
              <td class="td-name">${s}</td>
              <td style="text-align:center;">${isLab?'—':m.mid}<span style="font-size:10px;color:var(--text3);">${isLab?'':`/${30}`}</span></td>
              <td style="text-align:center;">${isLab?'—':m.ext}<span style="font-size:10px;color:var(--text3);">${isLab?'':`/${70}`}</span></td>
              <td style="text-align:center;font-weight:600;">${isLab?m.mid:m.total}<span style="font-size:10px;color:var(--text3);">/${isLab?50:100}</span></td>
              <td style="text-align:center;font-weight:600;color:${grade==='O'||grade==='A+'?'var(--green)':grade==='F'?'var(--red)':'var(--amber)'};">${grade}</td>
              <td style="text-align:center;"><span class="status ${pass?'s-pass':'s-fail'}">${pass?'Pass':'Fail'}</span></td>
            </tr>`;
          }).join('')}</tbody>
        </table>
      </div>
    </div>
  </div>
  <div id="ex-cgpa" class="tab-content">
    <div class="grid-2">
      <div class="card">
        <div class="card-header"><h3>🏆 CGPA Progression</h3></div>
        <div class="card-body">
          <div class="cgpa-display">
            <div class="cgpa-ring">
              <svg viewBox="0 0 120 120" width="120" height="120">
                <circle cx="60" cy="60" r="50" fill="none" stroke="var(--bg4)" stroke-width="10"/>
                <circle cx="60" cy="60" r="50" fill="none" stroke="url(#cgpaGrad)" stroke-width="10" stroke-dasharray="${(8.42/10)*314.16} 314.16" stroke-linecap="round" transform="rotate(-90 60 60)"/>
                <defs><linearGradient id="cgpaGrad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#4f6ef7"/><stop offset="100%" stop-color="#7c3aed"/></linearGradient></defs>
              </svg>
              <div class="cgpa-center"><span class="cgpa-val">8.42</span><span class="cgpa-label">CGPA</span></div>
            </div>
          </div>
          <div class="chart-wrap"><canvas id="cgpaChart"></canvas></div>
        </div>
      </div>
      <div class="card">
        <div class="card-header"><h3>📊 Semester-wise SGPA</h3></div>
        <div class="card-body">
          ${[['Sem 1',7.8],[' Sem 2',8.1],['Sem 3',8.3],['Sem 4',8.5],['Sem 5 (Ongoing)',8.42]].map(([s,v])=>`
            <div style="padding:10px 0;border-bottom:1px solid var(--border);">
              <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
                <span style="font-size:13px;">${s}</span>
                <span style="font-size:13px;font-weight:600;color:${v>=8?'var(--green)':'var(--amber)'};">${v}</span>
              </div>
              <div class="progress-bar"><div class="progress-fill pf-blue" style="width:${v/10*100}%"></div></div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  </div>
  <div id="ex-schedule" class="tab-content">
    <div class="card">
      <div class="card-header"><h3>📅 End Semester Exam Schedule</h3></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Date</th><th>Subject</th><th>Time</th><th>Venue</th><th>Duration</th></tr></thead>
          <tbody>${[['Dec 10','Data Structures','10:00 AM','Hall A-1','3 hours'],['Dec 12','Operating Systems','10:00 AM','Hall A-2','3 hours'],['Dec 14','DBMS','10:00 AM','Hall B-1','3 hours'],['Dec 16','Computer Networks','2:00 PM','Hall A-1','3 hours'],['Dec 18','Software Engineering','10:00 AM','Hall C-1','3 hours'],['Dec 20','OS Lab','2:00 PM','Lab-3','2 hours'],['Dec 22','DBMS Lab','2:00 PM','Lab-4','2 hours']].map(([d,s,t,v,dur])=>`
            <tr><td style="font-weight:500;">${d}, 2024</td><td>${s}</td><td>${t}</td><td>${v}</td><td>${dur}</td></tr>
          `).join('')}</tbody>
        </table>
      </div>
    </div>
  </div>
  ${currentRole==='admin'||currentRole==='faculty'?`
  <div id="ex-entry" class="tab-content">
    <div class="card">
      <div class="card-header"><h3>📋 Enter Marks</h3><button class="btn-primary">💾 Save Marks</button></div>
      <div class="card-body">
        <div class="form-grid" style="margin-bottom:16px;">
          <div class="form-group"><label>Subject</label><select>${SUBJECTS.map(s=>`<option>${s}</option>`).join('')}</select></div>
          <div class="form-group"><label>Exam Type</label><select><option>Mid-Term</option><option>End Semester</option></select></div>
        </div>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Roll No.</th><th>Student</th><th>Marks Obtained</th><th>Out of</th></tr></thead>
          <tbody>${STUDENTS.slice(0,5).map(s=>`
            <tr>
              <td style="font-family:monospace;font-size:12px;">${s.id}</td>
              <td>${s.name}</td>
              <td><input type="number" style="background:var(--bg3);border:1px solid var(--border);border-radius:6px;padding:6px 10px;color:var(--text);width:80px;font-size:13px;outline:none;" min="0" max="30" value="${Math.floor(Math.random()*10+18)}"></td>
              <td style="color:var(--text2);">30</td>
            </tr>
          `).join('')}</tbody>
        </table>
      </div>
    </div>
  </div>`:``}`;
}

// ==================== PLACEMENT ====================
function renderPlacement() {
  return `
  <div class="stats-grid">
    <div class="stat-card blue"><div class="stat-label">Companies Visiting</div><div class="stat-value" style="color:#818cf8">28</div><div class="stat-icon">🏢</div></div>
    <div class="stat-card green"><div class="stat-label">Students Placed</div><div class="stat-value" style="color:#34d399">312</div><div class="stat-icon">✅</div></div>
    <div class="stat-card purple"><div class="stat-label">Highest Package</div><div class="stat-value" style="color:#c084fc;font-size:22px;">22 LPA</div><div class="stat-icon">💰</div></div>
    <div class="stat-card cyan"><div class="stat-label">Avg Package</div><div class="stat-value" style="color:#22d3ee;font-size:22px;">5.8 LPA</div><div class="stat-icon">📊</div></div>
  </div>
  <div class="module-tabs">
    <button class="tab-btn active" onclick="switchTab(this,'pl-drives')">🏢 Drives</button>
    <button class="tab-btn" onclick="switchTab(this,'pl-match')">🤖 AI Match</button>
    <button class="tab-btn" onclick="switchTab(this,'pl-resume')">📄 Resume</button>
  </div>
  <div id="pl-drives" class="tab-content active">
    ${COMPANIES.map(c=>`
      <div class="company-card">
        <div class="company-logo" style="background:var(--bg4);">${c.logo}</div>
        <div class="company-info">
          <div class="company-name">${c.name}</div>
          <div class="company-role">${c.role}</div>
          <div class="company-tags">${c.tags.map(t=>`<span class="tag-pill">${t}</span>`).join('')}</div>
        </div>
        <div style="text-align:right;">
          <div class="company-ctc">${c.ctc}</div>
          <div style="font-size:11px;color:var(--text2);margin-top:2px;">${c.eligibility}</div>
          <div style="font-size:11px;color:var(--text3);margin-top:2px;">${c.date}</div>
        </div>
        <button class="btn-primary" style="margin-left:8px;font-size:12px;" onclick="openModal('Apply to ${c.name}','Submit your application for ${c.role} position')">Apply</button>
      </div>
    `).join('')}
  </div>
  <div id="pl-match" class="tab-content">
    <div class="card">
      <div class="card-header"><h3>🤖 AI-Powered Job Matching</h3></div>
      <div class="card-body">
        <div class="ai-card" style="margin-bottom:16px;">
          <div style="font-size:13px;font-weight:600;margin-bottom:6px;">🎯 Your Profile Score: 82/100</div>
          <div style="font-size:12px;color:var(--text2);">Based on CGPA 8.42, Skills: DSA, Python, SQL, React | AI has matched you with 12 companies</div>
        </div>
        ${[{c:'Amazon',m:91,r:'SDE-1',s:'Strong DSA match, Python proficiency detected'},{c:'Microsoft',m:78,r:'SDE',s:'Good overall profile, work on system design'},{c:'TCS',m:95,r:'Software Engineer',s:'Perfect match for eligibility criteria'},{c:'Infosys',m:88,r:'Systems Engineer',s:'Good CGPA match, communication skills noted'}].map(j=>`
          <div style="display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--border);">
            <div style="flex:1;">
              <div style="font-size:13px;font-weight:600;">${j.c} — ${j.r}</div>
              <div style="font-size:11px;color:var(--text2);margin-top:2px;">${j.s}</div>
            </div>
            <div style="text-align:right;">
              <div style="font-size:16px;font-weight:700;color:${j.m>=90?'var(--green)':j.m>=75?'var(--amber)':'var(--red)'};">${j.m}%</div>
              <div style="font-size:10px;color:var(--text3);">Match</div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  </div>
  <div id="pl-resume" class="tab-content">
    <div class="grid-2">
      <div class="card">
        <div class="card-header"><h3>📄 My Resume</h3></div>
        <div class="card-body">
          <div style="border:2px dashed var(--border2);border-radius:var(--radius);padding:32px;text-align:center;margin-bottom:16px;">
            <div style="font-size:36px;margin-bottom:12px;">📄</div>
            <div style="font-size:13px;font-weight:500;margin-bottom:4px;">Aryan_Sharma_Resume.pdf</div>
            <div style="font-size:11px;color:var(--text2);">Last updated: Nov 20, 2024</div>
          </div>
          <div style="display:flex;gap:8px;">
            <button class="btn-secondary" style="flex:1;justify-content:center;">👁 Preview</button>
            <button class="btn-primary" style="flex:1;justify-content:center;" onclick="openModal('Upload Resume','Upload your latest resume in PDF format')">⬆ Upload New</button>
          </div>
        </div>
      </div>
      <div class="card">
        <div class="card-header"><h3>📊 Applications</h3></div>
        <div class="card-body">
          ${[{c:'TCS',r:'Applied',cl:'s-active'},{c:'Infosys',r:'Under Review',cl:'s-late'},{c:'Amazon',r:'Shortlisted',cl:'s-present'},{c:'Wipro',r:'Applied',cl:'s-active'}].map(a=>`
            <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid var(--border);">
              <span style="font-size:13px;font-weight:500;">${a.c}</span>
              <span class="status ${a.cl}">${a.r}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  </div>`;
}

// ==================== AI ANALYTICS ====================
function renderAI() {
  return `
  <div class="ai-card" style="margin-bottom:20px;display:flex;align-items:center;gap:16px;">
    <div style="font-size:36px;">🤖</div>
    <div>
      <div style="font-size:16px;font-weight:700;">AI-Powered Academic Analytics</div>
      <div style="font-size:13px;color:var(--text2);margin-top:4px;">Machine learning model analyzing 6 semesters of data. Last updated: Today</div>
    </div>
  </div>
  <div class="grid-2">
    <div class="card">
      <div class="card-header"><h3>📈 Performance Prediction</h3></div>
      <div class="card-body">
        <div class="chart-wrap"><canvas id="aiPredChart"></canvas></div>
        <div style="padding:12px;background:rgba(79,110,247,.08);border:1px solid rgba(79,110,247,.2);border-radius:var(--radius2);margin-top:12px;">
          <div style="font-size:12px;font-weight:600;color:#818cf8;margin-bottom:4px;">🎯 Prediction for Sem 5 Final</div>
          <div style="font-size:13px;">Estimated SGPA: <strong>8.5–8.7</strong> (Confidence: 87%)</div>
          <div style="font-size:12px;color:var(--text2);margin-top:4px;">Based on mid-term performance and attendance patterns</div>
        </div>
      </div>
    </div>
    <div class="card">
      <div class="card-header"><h3>⚠️ At-Risk Analysis</h3></div>
      <div class="card-body">
        <div style="margin-bottom:16px;">
          <div style="font-size:12px;color:var(--text2);margin-bottom:8px;">Risk Assessment — Current Semester</div>
          ${[{s:'Data Structures',r:'Low',l:'low',d:'Attendance 85%, marks on track'},{s:'Operating Systems',r:'Medium',l:'med',d:'Attendance 67% — needs improvement'},{s:'OS Lab',r:'High',l:'high',d:'Attendance 73% — 2 classes short of min'}].map(x=>`
            <div class="risk-item">
              <div class="risk-level risk-${x.l}"></div>
              <div>
                <div style="font-size:13px;font-weight:500;">${x.s} — <span style="color:${x.l==='low'?'var(--green)':x.l==='med'?'var(--amber)':'var(--red)'};">${x.r} Risk</span></div>
                <div style="font-size:11px;color:var(--text2);">${x.d}</div>
              </div>
            </div>
          `).join('')}
        </div>
        <div style="padding:12px;background:rgba(245,158,11,.08);border:1px solid rgba(245,158,11,.2);border-radius:var(--radius2);">
          <div style="font-size:12px;font-weight:600;color:var(--amber);">💡 AI Recommendation</div>
          <div style="font-size:12px;color:var(--text2);margin-top:4px;">Attend 4 more OS Lab sessions and score 22+ in end-sem to maintain 8.5+ SGPA</div>
        </div>
      </div>
    </div>
  </div>
  <div class="card">
    <div class="card-header"><h3>🎓 AI-Based Recommendation System</h3></div>
    <div class="card-body">
      <div style="margin-bottom:16px;">
        <div style="font-size:12px;color:var(--text2);margin-bottom:8px;">Personalized Recommendations Based on Your Profile</div>
        <button class="btn-primary" onclick="getRecommendations()" style="margin-bottom:12px;">🔍 Get My Recommendations</button>
        <div id="recommendationsContainer">
          <div style="text-align:center;color:var(--text2);font-size:13px;padding:20px;">
            Click "Get My Recommendations" to see personalized suggestions for courses, certifications, and career paths.
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="card">
    <div class="card-header"><h3>📊 Study Pattern Analysis</h3></div>
    <div class="card-body"><div class="chart-wrap" style="height:180px;"><canvas id="studyChart"></canvas></div></div>
  </div>`;
}

// ==================== DOCUMENT VAULT ====================
function renderVault() {
  const docs = [
    { name: 'CV - Priyanshu Tripathi', icon: '📄', size: '145 KB', date: 'Apr 2026', type: 'cv', studentId: 'BBD18CS008' },
    { name: 'Admit Card Sem 5', icon: '🎫', size: '214 KB', date: 'Nov 2024' },
    { name: 'Marksheet Sem 4', icon: '📊', size: '182 KB', date: 'Jul 2024' },
    { name: 'Marksheet Sem 3', icon: '📊', size: '178 KB', date: 'Jan 2024' },
    { name: 'Fee Receipt Sem 4', icon: '🧾', size: '56 KB', date: 'Jul 2024' },
    { name: 'ID Card 2024-25', icon: '🪪', size: '124 KB', date: 'Aug 2024' },
    { name: 'Bonafide Certificate', icon: '📜', size: '98 KB', date: 'Oct 2024' },
    { name: 'Character Certificate', icon: '📜', size: '88 KB', date: 'Sep 2024' },
    { name: 'Enrollment Letter', icon: '📋', size: '142 KB', date: 'Aug 2021' },
    { name: 'Scholarship Letter', icon: '🏅', size: '76 KB', date: 'Aug 2024' },
  ];
  return `
  <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;">
    <div style="display:flex;align-items:center;gap:8px;">
      <div class="search-bar"><span>🔍</span><input type="text" placeholder="Search documents..."></div>
      <select style="background:var(--bg2);border:1px solid var(--border);border-radius:6px;padding:8px 12px;color:var(--text);font-size:13px;"><option>All Types</option><option>CVs</option><option>Marksheets</option><option>Certificates</option><option>Receipts</option></select>
    </div>
    <button class="btn-primary" onclick="openModal('Upload Document','Upload a new document to the secure vault')">⬆ Upload Document</button>
  </div>
  <div class="doc-grid">
    ${docs.map(d=>{
      const isCV = d.type === 'cv';
      return `
      <div class="doc-card" style="cursor:pointer;" onclick="${isCV ? `downloadCV('${d.studentId}')` : `downloadDocument('${d.name}')`}">
        <div class="doc-icon">${d.icon}</div>
        <div class="doc-name">${d.name}</div>
        <div class="doc-size">${d.size} • ${d.date}</div>
        <div style="margin-top:8px;display:flex;gap:6px;justify-content:center;">
          <span style="font-size:10px;padding:2px 6px;background:rgba(79,110,247,.15);color:#818cf8;border-radius:10px;">⬇ Download</span>
        </div>
      </div>`;
    }).join('')}
  </div>`;
}

// ==================== TIMETABLE ====================
function renderTimetable() {
  const days = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const slots = ['9–10','10–11','11–12','12–1','1–2 (Break)','2–3','3–4','4–5'];
  const tt = {
    'Monday':    ['Data Structures','Data Structures','—','DBMS','—','OS Lab','OS Lab','—'],
    'Tuesday':   ['Operating Systems','—','Computer Networks','CN','—','DBMS Lab','DBMS Lab','—'],
    'Wednesday': ['DBMS','Software Engg','—','Data Structures','—','—','CN Lab','—'],
    'Thursday':  ['OS','OS','DBMS','—','—','Software Engg','—','Seminar'],
    'Friday':    ['CN','Data Structures','—','Software Engg','—','OS Lab','—','—'],
    'Saturday':  ['Tutorial','—','—','—','—','—','—','—'],
  };
  const colors = {'Data Structures':'tt-blue','Operating Systems':'tt-amber','DBMS':'tt-green','Computer Networks':'tt-cyan','Software Engg':'tt-pink','OS Lab':'tt-amber','DBMS Lab':'tt-green','CN Lab':'tt-cyan','OS':'tt-amber','CN':'tt-cyan','Seminar':'tt-pink','Tutorial':'tt-blue','—':'tt-empty'};
  return `
  <div class="card">
    <div class="card-header"><h3>📅 Weekly Timetable — B.Tech CSE Sem 5</h3><button class="btn-secondary" onclick="downloadReport()">⬇ Download PDF</button></div>
    <div class="table-wrap">
      <table class="timetable">
        <thead><tr><th>Day / Time</th>${slots.map(s=>`<th>${s}</th>`).join('')}</tr></thead>
        <tbody>${days.map(d=>`
          <tr><td style="font-weight:600;font-size:12px;padding:10px 16px;">${d}</td>
          ${(tt[d]||[]).map(c=>`<td><div class="${colors[c]||'tt-empty'} tt-cell">${c==='—'?'—':c}</div></td>`).join('')}
          </tr>
        `).join('')}</tbody>
      </table>
    </div>
  </div>`;
}

// ==================== PROFILE ====================
function renderProfile() {
  return `
  <div class="card" style="margin-bottom:16px;">
    <div class="profile-header">
      <div class="profile-avatar av-student" style="background:linear-gradient(135deg,#f59e0b,#ef4444);">AS</div>
      <div class="profile-info">
        <h2>Aryan Sharma</h2>
        <div class="tag">B.Tech CSE (Hons.) | Semester 5 | Batch 2021–25</div>
        <div class="profile-stats">
          <div class="ps-item"><div class="val">8.42</div><div class="lbl">CGPA</div></div>
          <div class="ps-item"><div class="val">78%</div><div class="lbl">Attendance</div></div>
          <div class="ps-item"><div class="val">0</div><div class="lbl">Backlogs</div></div>
          <div class="ps-item"><div class="val">Sem 5</div><div class="lbl">Current</div></div>
        </div>
      </div>
      <div style="display:flex;gap:8px;">
        <button class="btn-secondary" onclick="openModal('Edit Profile','Update your personal information')">✏️ Edit Profile</button>
        <button class="btn-primary" onclick="downloadCV('BBD21CS001')">📥 Download CV</button>
      </div>
    </div>
    <div class="card-body">
      <div class="form-grid">
        ${[['Enrollment No.','BBD21CS001'],['Date of Birth','March 15, 2003'],['Mobile','9876543210'],['Email','aryan.sharma@bbdniit.ac.in'],['Branch','Computer Science & Engineering'],['Section','5-A'],['Father\'s Name','Mr. Rajesh Sharma'],['Mother\'s Name','Mrs. Sunita Sharma'],['Address','Gomti Nagar, Lucknow, UP'],['Blood Group','B+'],['Interests','Technology, AI, Programming'],['Performance','{"math":85,"computer_science":92,"data_structures":88}']].map(([l,v])=>`
          <div class="form-group">
            <label>${l}</label>
            <input type="text" value="${v}" readonly style="color:var(--text);">
          </div>
        `).join('')}
      </div>
    </div>
  </div>`;
}

// ==================== ANALYTICS ====================
function renderAnalytics() {
  return `
  <div class="stats-grid">
    <div class="stat-card blue"><div class="stat-label">Total Students</div><div class="stat-value" style="color:#818cf8">4,872</div><div class="stat-icon">🎓</div></div>
    <div class="stat-card green"><div class="stat-label">Pass Rate</div><div class="stat-value" style="color:#34d399">94.2%</div><div class="stat-icon">✅</div></div>
    <div class="stat-card purple"><div class="stat-label">Placement Rate</div><div class="stat-value" style="color:#c084fc">78.5%</div><div class="stat-icon">🏢</div></div>
    <div class="stat-card cyan"><div class="stat-label">Revenue (2024)</div><div class="stat-value" style="color:#22d3ee;font-size:24px;">₹8.4Cr</div><div class="stat-icon">💰</div></div>
  </div>
  <div class="grid-2">
    <div class="card"><div class="card-header"><h3>📊 Department-wise Strength</h3></div><div class="card-body"><div class="chart-wrap"><canvas id="deptChart"></canvas></div></div></div>
    <div class="card"><div class="card-header"><h3>📈 Monthly Fee Collection</h3></div><div class="card-body"><div class="chart-wrap"><canvas id="monthFeeChart"></canvas></div></div></div>
  </div>
  <div class="card">
    <div class="card-header"><h3>📊 Annual Attendance Heatmap</h3></div>
    <div class="card-body">
      <div style="display:grid;grid-template-columns:repeat(12,1fr);gap:4px;">
        ${Array.from({length:48}).map((_,i)=>{const v=Math.random();const c=v>0.8?'var(--green)':v>0.6?'#22c55e':v>0.4?'var(--amber)':v>0.2?'#f97316':'var(--red)';return `<div title="${Math.round(v*100)}% attendance" style="height:14px;border-radius:2px;background:${c};opacity:${0.3+v*0.7};cursor:pointer;" onclick="openModal('Attendance Detail','Week ${i+1}: ${Math.round(v*100)}% average attendance across all subjects')"></div>`}).join('')}
      </div>
      <div style="display:flex;gap:16px;margin-top:12px;justify-content:center;">
        ${[['≥80%','var(--green)'],['60–79%','var(--amber)'],['<60%','var(--red)']].map(([l,c])=>`<div style="display:flex;align-items:center;gap:5px;font-size:11px;color:var(--text2);"><div style="width:12px;height:12px;border-radius:2px;background:${c};"></div>${l}</div>`).join('')}
      </div>
    </div>
  </div>`;
}

// ==================== CHART INIT ====================
const CHART_DEFAULTS = {
  plugins: { legend: { labels: { color: '#8b90a8', font: { family: 'DM Sans', size: 11 }, boxWidth: 10, padding: 10 } } },
  scales: {
    x: { ticks: { color: '#8b90a8', font: { size: 10 } }, grid: { color: 'rgba(255,255,255,.04)' } },
    y: { ticks: { color: '#8b90a8', font: { size: 10 } }, grid: { color: 'rgba(255,255,255,.04)' } }
  }
};

function newChart(id, config) {
  const el = document.getElementById(id);
  if (!el) return;
  destroyChart(id);
  config.options = { responsive: true, maintainAspectRatio: false, ...CHART_DEFAULTS, ...(config.options||{}) };
  if (config.options.plugins) config.options.plugins = { ...CHART_DEFAULTS.plugins, ...config.options.plugins };
  chartInstances[id] = new Chart(el, config);
}

function destroyChart(id) { if (chartInstances[id]) { chartInstances[id].destroy(); delete chartInstances[id]; } }
function destroyAllCharts() { Object.keys(chartInstances).forEach(destroyChart); }

function initCharts(page) {
  const blue = '#4f6ef7', purple = '#7c3aed', cyan = '#06b6d4', green = '#10b981', amber = '#f59e0b';
  switch(page) {
    case 'dashboard':
      if (currentRole === 'admin') {
        newChart('enrollChart', { type: 'bar', data: { labels: ['2019','2020','2021','2022','2023','2024'], datasets: [{ label: 'New Enrollments', data: [820,940,1050,1180,1320,1480], backgroundColor: 'rgba(79,110,247,.7)', borderRadius: 4 }] }, options: { plugins: { legend: { display: false } } } });
        newChart('branchChart', { type: 'doughnut', data: { labels: ['CSE','ECE','ME','CE','MBA'], datasets: [{ data: [1820,980,760,640,672], backgroundColor: [blue,purple,cyan,green,amber], borderWidth: 0 }] }, options: { cutout: '65%', plugins: { legend: { position: 'bottom' } }, scales: {} } });
      } else if (currentRole === 'student') {
        newChart('perfChart', { type: 'line', data: { labels: ['Sem 1','Sem 2','Sem 3','Sem 4','Sem 5'], datasets: [{ label: 'SGPA', data: [7.8,8.1,8.3,8.5,8.42], borderColor: blue, backgroundColor: 'rgba(79,110,247,.1)', tension: 0.4, fill: true, pointBackgroundColor: blue, pointRadius: 5 }] } });
        newChart('attTrendChart', { type: 'line', data: { labels: ['Sep','Oct','Nov','Dec'], datasets: SUBJECTS.slice(0,3).map((s,i) => ({ label: s, data: [85,82,78,76].map(v=>v+(i*3-3)+Math.random()*3|0), borderColor: [blue,purple,cyan][i], tension: 0.4, fill: false })) } });
      } else if (currentRole === 'faculty') {
        newChart('classChart', { type: 'bar', data: { labels: ['0–40','40–50','50–60','60–70','70–80','80–90','90–100'], datasets: [{ label: 'No. of Students', data: [2,5,12,22,18,9,4], backgroundColor: 'rgba(79,110,247,.7)', borderRadius: 4 }] }, options: { plugins: { legend: { display: false } } } });
      } else if (currentRole === 'parent') {
        newChart('parentPerf', { type: 'radar', data: { labels: SUBJECTS.slice(0,6), datasets: [{ label: 'Marks %', data: [89,78,100,83,93,90], borderColor: blue, backgroundColor: 'rgba(79,110,247,.15)', pointBackgroundColor: blue }] }, options: { scales: { r: { ticks: { color: '#8b90a8', backdropColor: 'transparent' }, grid: { color: 'rgba(255,255,255,.08)' }, pointLabels: { color: '#8b90a8', font: { size: 10 } } } } } });
      }
      break;
    case 'attendance':
      if (currentRole === 'student') {
        newChart('attTrendChart', { type: 'line', data: { labels: ['Wk1','Wk2','Wk3','Wk4','Wk5','Wk6','Wk7','Wk8'], datasets: [{ label: 'Avg Attendance %', data: [90,88,82,79,76,78,80,78], borderColor: blue, backgroundColor: 'rgba(79,110,247,.1)', tension: 0.4, fill: true, pointBackgroundColor: blue }] } });
      }
      break;
    case 'fees':
      newChart('feeChart', { type: 'pie', data: { labels: ['Paid','Pending'], datasets: [{ data: [186000,202000], backgroundColor: [green,'rgba(239,68,68,.6)'], borderWidth: 0 }] }, options: { cutout: '60%', plugins: { legend: { position: 'bottom' } }, scales: {} } });
      break;
    case 'exams':
      newChart('cgpaChart', { type: 'line', data: { labels: ['Sem 1','Sem 2','Sem 3','Sem 4','Sem 5'], datasets: [{ label: 'SGPA', data: [7.8,8.1,8.3,8.5,8.42], borderColor: purple, backgroundColor: 'rgba(124,58,237,.15)', tension: 0.4, fill: true, pointBackgroundColor: purple, pointRadius: 5 }] } });
      break;
    case 'ai':
      newChart('aiPredChart', { type: 'line', data: { labels: ['Sem 1','Sem 2','Sem 3','Sem 4','Sem 5','Sem 6 (Pred)'], datasets: [{ label: 'Actual SGPA', data: [7.8,8.1,8.3,8.5,8.42,null], borderColor: blue, tension: 0.4, fill: false, pointBackgroundColor: blue },{ label: 'Predicted', data: [null,null,null,null,8.42,8.6], borderColor: green, borderDash: [5,5], tension: 0.4, fill: false, pointBackgroundColor: green }] } });
      newChart('studyChart', { type: 'bar', data: { labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], datasets: [{ label: 'Study Hours', data: [4,3,5,2,4,6,3], backgroundColor: 'rgba(79,110,247,.7)', borderRadius: 4 },{ label: 'Screen Time', data: [6,7,5,8,6,4,9], backgroundColor: 'rgba(239,68,68,.4)', borderRadius: 4 }] } });
      break;
    case 'analytics':
      newChart('deptChart', { type: 'bar', data: { labels: ['CSE','ECE','ME','CE','MBA','MCA'], datasets: [{ label: 'Students', data: [1820,980,760,640,420,252], backgroundColor: [blue,purple,cyan,green,amber,'#ec4899'], borderRadius: 4 }] }, options: { plugins: { legend: { display: false } } } });
      newChart('monthFeeChart', { type: 'line', data: { labels: ['Jul','Aug','Sep','Oct','Nov','Dec'], datasets: [{ label: 'Fee Collected (₹L)', data: [120,240,80,60,95,180], borderColor: green, backgroundColor: 'rgba(16,185,129,.1)', tension: 0.4, fill: true }] } });
      break;
  }
}

// ==================== HELPERS ====================
function switchTab(btn, targetId) {
  const parent = btn.closest('.module-tabs') || btn.parentElement;
  parent.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const contentArea = btn.closest('.content') || document.getElementById('contentArea');
  contentArea.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  const target = contentArea.querySelector('#' + targetId);
  if (target) target.classList.add('active');
}

function openModal(title, subtitle, content) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalSubtitle').textContent = subtitle || '';
  document.getElementById('modalContent').innerHTML = content || '';
  document.getElementById('modalOverlay').classList.add('open');
}

function closeModal() { document.getElementById('modalOverlay').classList.remove('open'); }

function toggleNotif() {
  document.getElementById('notifPanel').classList.toggle('open');
  document.getElementById('notifOverlay').classList.toggle('open');
}

let voiceOpen = false;
function toggleVoice() {
  voiceOpen = !voiceOpen;
  document.getElementById('voiceModal').classList.toggle('open', voiceOpen);
  if (voiceOpen) {
    document.getElementById('voiceBtn').classList.add('listening');
    document.getElementById('voiceWave').style.display = 'flex';
    document.getElementById('voiceStatus').textContent = 'Listening...';
    setTimeout(() => {
      document.getElementById('voiceStatus').textContent = 'Heard: "Check my attendance"';
      document.getElementById('voiceResult').innerHTML = '→ Navigating to Attendance page';
      document.getElementById('voiceWave').style.display = 'none';
      document.getElementById('voiceBtn').classList.remove('listening');
      setTimeout(() => { navigateTo('attendance'); closeVoice(); }, 1000);
    }, 2500);
  } else closeVoice();
}
function closeVoice() {
  voiceOpen = false;
  document.getElementById('voiceModal').classList.remove('open');
  document.getElementById('voiceBtn').classList.remove('listening');
  document.getElementById('voiceResult').textContent = '';
  document.getElementById('voiceStatus').textContent = 'Say: "Check my attendance" or "Show timetable"';
}

function openChat() { document.getElementById('chatWindow').classList.add('open'); }
function closeChat() { document.getElementById('chatWindow').classList.remove('open'); }

const BOT_REPLIES = {
  'attendance': 'Your overall attendance is <strong>78%</strong> across all subjects. OS Lab is at 73% — you need 2 more classes. <a href="#" onclick="navigateTo(\'attendance\');closeChat();">View details →</a>',
  'fee': 'Semester 5 fee of <strong>₹50,000</strong> is pending. Due date: <strong>Dec 15, 2024</strong>. <a href="#" onclick="navigateTo(\'fees\');closeChat();">Pay now →</a>',
  'result': 'Your current CGPA is <strong>8.42</strong>. Mid-term results are out — DBMS: 100/100, DS: 89/100. <a href="#" onclick="navigateTo(\'exams\');closeChat();">View all marks →</a>',
  'timetable': 'Today\'s classes: 9AM Data Structures (L-101), 11AM DBMS (L-205), 2PM OS Lab (Lab-3), 4PM Software Engg. <a href="#" onclick="navigateTo(\'timetable\');closeChat();">Full timetable →</a>',
  'placement': 'TCS is visiting on <strong>Dec 5</strong> for Software Engineer role (3.5 LPA). You are eligible (CGPA 8.42 ≥ 6.0). <a href="#" onclick="navigateTo(\'placement\');closeChat();">Apply now →</a>',
  'cgpa': 'Your CGPA is <strong>8.42</strong>. Predicted Sem 5 SGPA: 8.5–8.7. You\'re on track for distinction!',
  'default': 'I can help you with attendance, fees, results, timetable, placements, and more. Try asking about any of these topics!'
};
function sendChat() {
  const input = document.getElementById('chatInput');
  const msg = input.value.trim();
  if (!msg) return;
  const msgs = document.getElementById('chatMessages');
  msgs.innerHTML += `<div class="msg user"><div class="msg-bubble">${msg}</div></div>`;
  input.value = '';
  const key = Object.keys(BOT_REPLIES).find(k => msg.toLowerCase().includes(k));
  setTimeout(() => {
    msgs.innerHTML += `<div class="msg bot"><div class="msg-bubble">🤖 ${BOT_REPLIES[key]||BOT_REPLIES.default}</div></div>`;
    msgs.scrollTop = msgs.scrollHeight;
  }, 600);
  msgs.scrollTop = msgs.scrollHeight;
}

function payFee(sem, amt) {
  openModal('💳 Pay Fee — Semester ' + sem, `Amount: ₹${amt.toLocaleString('en-IN')} via Razorpay`, `
    <div style="padding:16px;background:var(--bg3);border-radius:var(--radius2);text-align:center;">
      <div style="font-size:32px;margin-bottom:12px;">💳</div>
      <div style="font-size:15px;font-weight:600;margin-bottom:4px;">Razorpay Secure Checkout</div>
      <div style="font-size:13px;color:var(--text2);">Amount: ₹${amt.toLocaleString('en-IN')}</div>
      <div style="margin-top:16px;padding:10px;background:rgba(16,185,129,.1);border-radius:6px;font-size:12px;color:var(--green);">🔒 PCI-DSS Compliant | 256-bit SSL</div>
    </div>
  `);
  document.getElementById('modalAction').textContent = '💳 Pay ₹' + (amt/1000).toFixed(0) + 'K';
  document.getElementById('modalAction').onclick = () => { closeModal(); showToast('✅ Payment of ₹' + amt.toLocaleString('en-IN') + ' successful!'); navigateTo('fees'); };
}

function downloadReceipt(sem) { showToast('⬇ Downloading fee receipt for Semester ' + sem + '...'); }
function downloadReport() { showToast('⬇ Downloading report card as PDF...'); }
function downloadCV(studentId) {
  const student = STUDENTS.find(s => s.id === studentId);
  if (!student || !student.cv) {
    showToast('❌ CV not available for this student');
    return;
  }
  
  const cv = student.cv;
  let cvText = `CURRICULUM VITAE\n`;
  cvText += `${'='.repeat(80)}\n\n`;
  cvText += `NAME: ${student.name}\n`;
  cvText += `ENROLLMENT: ${student.id}\n`;
  cvText += `EMAIL: ${cv.email}\n`;
  cvText += `PHONE: ${cv.phone}\n`;
  cvText += `ADDRESS: ${cv.address}\n`;
  cvText += `DATE OF BIRTH: ${cv.dob}\n\n`;
  
  cvText += `EDUCATION\n`;
  cvText += `${'-'.repeat(80)}\n`;
  cv.education.forEach(e => {
    cvText += `${e.degree}\n`;
    cvText += `${e.inst} | Passed: ${e.year}\n`;
    cvText += `CGPA: ${e.cgpa}\n\n`;
  });
  
  cvText += `TECHNICAL SKILLS\n`;
  cvText += `${'-'.repeat(80)}\n`;
  cvText += `${cv.skills.join(', ')}\n\n`;
  
  cvText += `PROFESSIONAL EXPERIENCE\n`;
  cvText += `${'-'.repeat(80)}\n`;
  cv.experience.forEach(e => {
    cvText += `${e.title}\n`;
    cvText += `${e.company} | ${e.period}\n`;
    cvText += `${e.desc}\n\n`;
  });
  
  cvText += `PROJECTS\n`;
  cvText += `${'-'.repeat(80)}\n`;
  cv.projects.forEach(p => {
    cvText += `${p.title} [Grade: ${p.score}]\n`;
    cvText += `${p.desc}\n\n`;
  });
  
  cvText += `CERTIFICATIONS\n`;
  cvText += `${'-'.repeat(80)}\n`;
  cv.certifications.forEach(c => {
    cvText += `• ${c}\n`;
  });
  cvText += `\n`;
  
  cvText += `ACHIEVEMENTS & AWARDS\n`;
  cvText += `${'-'.repeat(80)}\n`;
  cv.achievements.forEach(a => {
    cvText += `• ${a}\n`;
  });
  
  const element = document.createElement('a');
  element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(cvText));
  element.setAttribute('download', `${student.name.replace(/\s+/g, '_')}_CV.txt`);
  element.style.display = 'none';
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
  showToast(`⬇ CV downloaded: ${student.name}_CV.txt`);
}

function downloadDocument(docName, docType) {
  const docTemplates = {
    'Admit Card Sem 5': `Babu Banarasi Das Northern India Institute of Technology
ADMIT CARD — SEMESTER 5 EXAMINATION
${'='.repeat(70)}

Student Name: Priyanshu Tripathi
Enrollment No: 2200560100084
Course: B.Tech Computer Science & Engineering
Semester: 8
Roll No: 15

Examination Schedule:
Date: December 10-30, 2024
Exam Time: 10:00 AM to 1:00 PM
Exam Centre: Main Campus, Block C

Instructions:
1. Report 15 minutes before exam time
2. Carry this admit card and valid ID
3. Use only blue/black pen for written exams
4. Calculators are not permitted
5. Mobile phones strictly prohibited

Registered Mobile: 9876543210
Email: aryan.sharma@bbdniit.ac.in

Issued on: November 2024
Signature: _______________`,
    
    'Marksheet Sem 4': `Babu Banarasi Das Northern India Institute of Technology
SEMESTER 4 MARKSHEET
${'='.repeat(70)}

Student Name: Priyanshu Tripathi
Enrollment No: 2200560100084
Course: B.Tech Computer Science & Engineering
Semester: 8 | Year: 2026
SGPA: 8.3 | Cumulative CGPA: 8.25

Subject Marks:
Data Structures          : 87/100
DBMS                     : 94/100
Operating Systems        : 82/100
Computer Networks        : 85/100
Software Engineering     : 89/100
Database Lab             : 88/100
OS Lab                   : 91/100

Total Marks: 596/700
Percentage: 85.14%
Grade: A+
Status: PASS

Date of Issue: July 2024
Verified by: Dr. Exam Controller`,

    'Marksheet Sem 3': `Babu Banarasi Das Northern India Institute of Technology
SEMESTER 3 MARKSHEET
${'='.repeat(70)}

Student Name: Priyanshu Tripathi
Enrollment No: 2200560100084
Course: B.Tech Computer Science & Engineering
Semester: 3 | Year: 2023
SGPA: 8.2 | Cumulative CGPA: 8.15

Subject Marks:
Data Structures          : 85/100
DBMS                     : 92/100
Discrete Mathematics     : 80/100
Web Development          : 86/100
Digital Electronics      : 83/100
DS Lab                   : 89/100
Web Lab                  : 87/100

Total Marks: 602/700
Percentage: 86.0%
Grade: A+
Status: PASS

Date of Issue: January 2024
Verified by: Dr. Exam Controller`,

    'Fee Receipt Sem 4': `Babu Banarasi Das Northern India Institute of Technology
FEE RECEIPT
${'='.repeat(70)}

Receipt No: FEE/2024/0456789
Receipt Date: July 15, 2024

Student Name: Priyanshu Tripathi
Enrollment No: 2200560100084
Semester: 4

Fee Details:
Tuition Fee              : ₹45,000
Lab Fee                  : ₹2,000
Examination Fee          : ₹1,000
Library Fee              : ₹500
Activity Fee             : ₹500
Total Amount Due         : ₹49,000

Amount Paid: ₹49,000
Payment Mode: Online (NEFT)
Transaction ID: NEFT0456789
Payment Status: COMPLETED

Due Date: July 10, 2024
Payment Date: July 12, 2024
Status: Paid

Authorized Signature: _______________`,

    'ID Card 2024-25': `Babu Banarasi Das Northern India Institute of Technology
STUDENT IDENTIFICATION CARD
${'='.repeat(70)}

ID No: BBDU/ST/BBD21CS001
Name: Priyanshu Tripathi
Enrollment: 2200560100084
Course: B.Tech CSE
Semester: 5 (as on card issue)
Batch: 2022-2026

DOB: july 31, 2003
Gender: Male
Blood Group: B+

Valid From: August 2024
Valid Till: July 2025

Issued By: Dean - Student Affairs
Date: August 10, 2024

IMPORTANT: This card is non-transferable and must be 
surrendered upon completion of course.
Issued Cards: Keep this card safely.`,

    'Bonafide Certificate': `Babu Banarasi Das Northern India Institute of Technology
BONAFIDE CERTIFICATE
${'='.repeat(70)}

This is to certify that Aryan Sharma (Enrollment No: BBD21CS001) 
is a bonafide student of Babu Banarasi Das Northern India Institute of Technology, pursuing 
B.Tech in Computer Science & Engineering, Semester 5.

He/She has been studying in this institution since August 2021 
and is a regular student with good academic standing.

This certificate is issued for the purpose of applying for 
Higher Education, Internship, Scholarship, Loan, and other 
official purposes.

Valid for: 6 months from date of issue

Issued By: Registrar Office
Date: October 2024
Signature: _______________

NOTE: This is a computer-generated certificate and requires 
no physical signature if issued from university portal.`,

    'Character Certificate': `Babu Banarasi Das Northern India Institute of Technology
CHARACTER CERTIFICATE
${'='.repeat(70)}

This is to certify that Aryan Sharma (Enrollment No: BBD21CS001), 
a student of B.Tech Computer Science & Engineering has maintained 
good moral character during his/her stay in this institution.

The student has been regular in attendance and has participated 
actively in various academic and co-curricular activities.

He/She is recommended as a person of good character for admission 
to higher institutions or for employment.

Issued By: Principal
Date: September 2024
Signature: _______________

Valid From: September 2024
Valid Till: September 2025`,

    'Enrollment Letter': `BABU BANARASI DAS NORTHERN INDIA INSTITUTE OF TECHNOLOGY
ENROLLMENT LETTER
${'='.repeat(70)}

Enrollment No: 2200560100084
Name: Priyanshu Tripathi
Course: B.Tech Computer Science & Engineering

Dear Priyanshu Tripathi,

Welcome to Babu Banarasi Das Northern India Institute of Technology!

This letter confirms your enrollment in our institution for the 
academic year 2021-2025.

Important Information:
- Enrollment Date: August 5, 2021
- Academic Session: 2021-2025
- Total Semesters: 8
- Reporting Time: Before academic session
- Hostel Facilities: Available (Apply separately)

Your current Semester: 5

For any queries or assistance, contact:
Registrar Office: +91-522-XXXX-XXXX
Email: registrar@bbdniit.ac.in

Best wishes for your academic journey!

Registrar
Babu Banarasi Das Northern India Institute of Technology
Date: August 2021`,

    'Scholarship Letter': `BABU BANARASI DAS NORTHERN INDIA INSTITUTE OF TECHNOLOGY
SCHOLARSHIP AWARD LETTER
${'='.repeat(70)}

Dear Aryan Sharma,

Congratulations!

You have been selected to receive the Merit-Based Scholarship 
for the Academic Year 2024-2025.

Scholarship Details:
Name: Merit Scholarship
Amount: ₹25,000 per semester
Valid Till: July 2025
Academic Performance: CGPA ≥ 7.5 required

Conditions:
1. Maintain minimum CGPA of 7.5
2. No disciplinary action against you
3. Regular attendance minimum 75%
4. Scholarship is non-transferable

Scholarship Payment: Will be credited to your bank account 
within 10 days of each semester.

Account Details Provided to: Bank Section

For further information, contact the Financial Aid Office.

Awarded By: Finance Office
Date: August 2024
Signature: _______________`
  };

  const content = docTemplates[docName] || `Document: ${docName}\n\nIssued by: Babu Banarasi Das Northern India Institute of Technology\nContent will be populated from actual document system.`;
  const fileName = docName.replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_-]/g, '') + '.txt';
  
  const element = document.createElement('a');
  element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(content));
  element.setAttribute('download', fileName);
  element.style.display = 'none';
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
  showToast(`⬇ Downloaded: ${docName}`);
}
function submitAttendance() { showToast('✅ Attendance submitted successfully for today!'); }
function markGeoAttendance() { showToast('📍 Location verified! Attendance marked successfully.'); }
function simulateFaceScan() { showToast('👤 Face verified! Attendance marked for Data Structures.'); }
function triggerPanic() {
  if (confirm('🆘 EMERGENCY ALERT\nThis will send your live location to campus security and your emergency contacts.\n\nProceed?')) {
    showToast('🆘 EMERGENCY ALERT SENT! Security & contacts notified. Help is on the way!');
  }
}

let toastTimer;
function showToast(msg) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.style.cssText = 'position:fixed;bottom:100px;left:50%;transform:translateX(-50%);background:var(--bg4);border:1px solid var(--border2);color:var(--text);padding:12px 20px;border-radius:10px;font-size:13px;z-index:1000;white-space:nowrap;box-shadow:0 4px 16px rgba(0,0,0,.4);transition:opacity .3s;';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.style.opacity = '1';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.style.opacity = '0', 3000);
}

// Close role selector on outside click
document.addEventListener('click', e => {
  const rs = document.getElementById('roleSelector');
  if (rs && !rs.contains(e.target) && !e.target.closest('.user-card')) rs.classList.remove('open');
});

// OTP input auto-advance
document.querySelectorAll('.otp-input').forEach((el, i, all) => {
  el.addEventListener('input', () => { if (el.value && i < all.length - 1) all[i+1].focus(); });
});

// AI Recommendation System
async function getRecommendations() {
  const container = document.getElementById('recommendationsContainer');
  container.innerHTML = '<div style="text-align:center;color:var(--text2);font-size:13px;padding:20px;">Loading recommendations...</div>';
  
  try {
    // Assuming student ID is 1 for demo, in real app get from current user
    const response = await fetch('/api/recommendations/1');
    const data = await response.json();
    
    container.innerHTML = `
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;">
        <div class="rec-section">
          <h4 style="font-size:14px;font-weight:600;margin-bottom:8px;">📚 Recommended Courses</h4>
          ${data.courses.map(course => `<div class="rec-item">${course}</div>`).join('')}
        </div>
        <div class="rec-section">
          <h4 style="font-size:14px;font-weight:600;margin-bottom:8px;">🎓 Certifications</h4>
          ${data.certifications.map(cert => `<div class="rec-item">${cert}</div>`).join('')}
        </div>
        <div class="rec-section">
          <h4 style="font-size:14px;font-weight:600;margin-bottom:8px;">💼 Career Paths</h4>
          ${data.careerPaths.map(path => `<div class="rec-item">${path}</div>`).join('')}
        </div>
      </div>
    `;
  } catch (error) {
    container.innerHTML = '<div style="text-align:center;color:var(--red);font-size:13px;padding:20px;">Failed to load recommendations. Please try again.</div>';
    console.error('Error fetching recommendations:', error);
  }
}

init();
