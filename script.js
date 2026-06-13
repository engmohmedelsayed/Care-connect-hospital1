const LOCAL_STORAGE_DATA = 'cc_hospital_data';
const LOCAL_STORAGE_USER = 'cc_hospital_user';

const sampleDoctors = [
  {
    id: 'doc-01',
    name: 'Dr. Lena Carter',
    specialization: 'General Practitioner',
    hospital: 'City Health Center',
    rating: 4.9,
    experience: 12,
    availability: 'Available Today',
    image: 'https://images.pexels.com/photos/5632399/pexels-photo-5632399.jpeg?w=160&h=160&fit=crop',
    bio: 'Experienced general practitioner helping families and seniors with compassionate care.',
    license: 'GP-54038',
    schedule: ['09:00 AM', '10:00 AM', '11:30 AM', '02:00 PM'],
    email: 'lena@careconnect.com',
    password: 'doctor123'
  },
  {
    id: 'doc-02',
    name: 'Dr. Aamir Patel',
    specialization: 'Cardiology',
    hospital: 'North Shore Hospital',
    rating: 4.8,
    experience: 15,
    availability: 'Limited Availability',
    image: 'https://images.pexels.com/photos/5632398/pexels-photo-5632398.jpeg?w=160&h=160&fit=crop',
    bio: 'Cardiologist focused on preventive care, chronic heart conditions, and home consultations.',
    license: 'CR-92104',
    schedule: ['10:00 AM', '01:00 PM', '03:00 PM'],
    email: 'aamir@careconnect.com',
    password: 'doctor123'
  },
  {
    id: 'doc-03',
    name: 'Dr. Mia Chen',
    specialization: 'Pediatrics',
    hospital: 'Lakeside Children’s Clinic',
    rating: 4.7,
    experience: 9,
    availability: 'Available Today',
    image: 'https://images.pexels.com/photos/5632400/pexels-photo-5632400.jpeg?w=160&h=160&fit=crop',
    bio: 'Pediatric specialist helping children with gentle exams and home care guidance.',
    license: 'PD-77019',
    schedule: ['09:30 AM', '11:00 AM', '02:30 PM', '04:00 PM'],
    email: 'mia@careconnect.com',
    password: 'doctor123'
  },
  {
    id: 'doc-04',
    name: 'Dr. Noah Evans',
    specialization: 'Orthopedics',
    hospital: 'Bridgepoint Medical',
    rating: 4.6,
    experience: 14,
    availability: 'Available Today',
    image: 'https://images.pexels.com/photos/4127881/pexels-photo-4127881.jpeg?w=160&h=160&fit=crop',
    bio: 'Orthopedic surgeon with home therapy support and fast appointment management.',
    license: 'OR-83124',
    schedule: ['08:30 AM', '12:00 PM', '03:30 PM'],
    email: 'noah@careconnect.com',
    password: 'doctor123'
  },
  {
    id: 'doc-05',
    name: 'Dr. Sofia Alvarez',
    specialization: 'Dermatology',
    hospital: 'Pine Grove Medical',
    rating: 4.5,
    experience: 8,
    availability: 'Limited Availability',
    image: 'https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?w=160&h=160&fit=crop',
    bio: 'Dermatologist specializing in skin care, wound healing, and home consultation support.',
    license: 'DR-60210',
    schedule: ['11:00 AM', '01:30 PM', '04:30 PM'],
    email: 'sofia@careconnect.com',
    password: 'doctor123'
  }
];

const samplePatients = [
  {
    id: 'pat-01',
    name: 'Marcus Lee',
    email: 'marcus@example.com',
    phone: '+1 555-0182',
    address: '12 Maple Street, Seattle, WA',
    password: 'patient123'
  },
  {
    id: 'pat-02',
    name: 'Nina Flores',
    email: 'nina@example.com',
    phone: '+1 555-0217',
    address: '88 Willow Avenue, Austin, TX',
    password: 'patient123'
  }
];

const sampleAppointments = [
  {
    appointmentId: 'apt-001',
    patientId: 'pat-01',
    doctorId: 'doc-01',
    date: getFormattedDate(1),
    time: '09:00 AM',
    status: 'Pending'
  },
  {
    appointmentId: 'apt-002',
    patientId: 'pat-02',
    doctorId: 'doc-03',
    date: getFormattedDate(2),
    time: '11:00 AM',
    status: 'Accepted'
  }
];

const sampleEmergencies = [
  {
    emergencyId: 'emr-001',
    patientId: 'pat-02',
    priority: 'High',
    address: '88 Willow Avenue, Austin, TX',
    emergencyType: 'Severe Pain',
    notes: 'Need immediate home visit, difficulty walking.',
    status: 'Pending'
  }
];

const state = {
  doctors: [],
  patients: [],
  appointments: [],
  emergencies: [],
  notifications: [],
  currentUser: null,
  filters: {
    search: '',
    specialization: '',
    experience: '',
    rating: '',
    available: false,
    hospital: ''
  }
};

function getFormattedDate(offsetDays = 0) {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  return date.toISOString().split('T')[0];
}

function initializeApp() {
  loadState().then(() => {
    attachEventListeners();
    renderHeader();
    renderHome();
    renderDoctors();
    renderDashboard();
    handleRoute();
  });
}

async function loadState() {
  const stored = localStorage.getItem(LOCAL_STORAGE_DATA);
  const savedUser = localStorage.getItem(LOCAL_STORAGE_USER);

  state.doctors = sampleDoctors.slice();
  state.patients = samplePatients.slice();
  state.appointments = sampleAppointments.slice();
  state.emergencies = sampleEmergencies.slice();
  state.notifications = [];

  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      state.doctors = parsed.doctors ?? state.doctors;
      state.patients = parsed.patients ?? state.patients;
      state.appointments = parsed.appointments ?? state.appointments;
      state.emergencies = parsed.emergencies ?? state.emergencies;
      state.notifications = parsed.notifications ?? state.notifications;
    } catch (err) {
      console.warn('Could not parse stored data', err);
    }
  }

  if (savedUser) {
    try {
      state.currentUser = JSON.parse(savedUser);
    } catch (err) {
      state.currentUser = null;
    }
  }

  persistState();
}

function persistState() {
  localStorage.setItem(LOCAL_STORAGE_DATA, JSON.stringify({
    doctors: state.doctors,
    patients: state.patients,
    appointments: state.appointments,
    emergencies: state.emergencies,
    notifications: state.notifications
  }));
}

function attachEventListeners() {
  document.getElementById('nav-login').addEventListener('click', () => navigateTo('register'));
  document.getElementById('nav-dashboard').addEventListener('click', () => navigateTo('dashboard'));
  window.addEventListener('hashchange', handleRoute);

  document.getElementById('login-form').addEventListener('submit', handleLogin);
  document.getElementById('register-form').addEventListener('submit', handleRegister);

  document.getElementById('register-patient-btn').addEventListener('click', () => setRegisterRole('patient'));
  document.getElementById('register-doctor-btn').addEventListener('click', () => setRegisterRole('doctor'));

  document.getElementById('doctor-search').addEventListener('input', event => {
    state.filters.search = event.target.value;
    renderDoctors();
  });
  document.getElementById('filter-specialization').addEventListener('change', event => {
    state.filters.specialization = event.target.value;
    renderDoctors();
  });
  document.getElementById('filter-hospital').addEventListener('change', event => {
    state.filters.hospital = event.target.value;
    renderDoctors();
  });
  document.getElementById('filter-experience').addEventListener('change', event => {
    state.filters.experience = event.target.value;
    renderDoctors();
  });
  document.getElementById('filter-rating').addEventListener('change', event => {
    state.filters.rating = event.target.value;
    renderDoctors();
  });
  document.getElementById('filter-available').addEventListener('change', event => {
    state.filters.available = event.target.checked;
    renderDoctors();
  });

  setRegisterRole('patient');
}

function setRegisterRole(role) {
  const patientBtn = document.getElementById('register-patient-btn');
  const doctorBtn = document.getElementById('register-doctor-btn');
  patientBtn.classList.toggle('active', role === 'patient');
  doctorBtn.classList.toggle('active', role === 'doctor');
  renderRegisterFields(role);
}

function renderRegisterFields(role) {
  const container = document.getElementById('register-fields');
  container.innerHTML = '';
  const fields = [
    { label: 'Full Name', id: 'register-name', type: 'text', placeholder: 'Your name', required: true },
    { label: 'Email', id: 'register-email', type: 'email', placeholder: 'you@example.com', required: true },
    { label: 'Phone', id: 'register-phone', type: 'tel', placeholder: '+1 555-0103', required: true },
    { label: 'Address', id: 'register-address', type: 'text', placeholder: 'Street, City, State', required: role === 'patient' }
  ];

  if (role === 'doctor') {
    fields.splice(3, 0,
      { label: 'Specialization', id: 'register-specialization', type: 'text', placeholder: 'Cardiology', required: true },
      { label: 'Experience (years)', id: 'register-experience', type: 'number', placeholder: '10', required: true },
      { label: 'Hospital', id: 'register-hospital', type: 'text', placeholder: 'City Hospital', required: true },
      { label: 'License Number', id: 'register-license', type: 'text', placeholder: 'DR-12345', required: true }
    );
  }

  fields.push(
    { label: 'Password', id: 'register-password', type: 'password', placeholder: '••••••••', required: true },
    { label: 'Confirm Password', id: 'register-confirm-password', type: 'password', placeholder: '••••••••', required: true }
  );

  fields.forEach(field => {
    const element = document.createElement('label');
    element.innerHTML = `<span>${field.label}</span>`;
    const input = document.createElement('input');
    input.id = field.id;
    input.type = field.type;
    input.placeholder = field.placeholder;
    input.required = field.required;
    element.appendChild(input);
    container.appendChild(element);
  });
  container.dataset.role = role;
}

function handleLogin(event) {
  event.preventDefault();
  const email = document.getElementById('login-email').value.trim().toLowerCase();
  const password = document.getElementById('login-password').value;
  const role = document.getElementById('login-role').value;

  const list = role === 'doctor' ? state.doctors : state.patients;
  const user = list.find(item => item.email.toLowerCase() === email && item.password === password);

  if (!user) {
    showToast('No user found with that email and password.', 'error');
    return;
  }

  state.currentUser = { ...user, role };
  localStorage.setItem(LOCAL_STORAGE_USER, JSON.stringify(state.currentUser));
  showToast(`Welcome back, ${state.currentUser.name}!`, 'success');
  renderHeader();
  navigateTo('dashboard');
}

function handleRegister(event) {
  event.preventDefault();
  const role = document.getElementById('register-fields').dataset.role;
  const name = document.getElementById('register-name').value.trim();
  const email = document.getElementById('register-email').value.trim().toLowerCase();
  const phone = document.getElementById('register-phone').value.trim();
  const password = document.getElementById('register-password').value;
  const confirmPassword = document.getElementById('register-confirm-password').value;

  if (password !== confirmPassword) {
    showToast('Passwords do not match.', 'error');
    return;
  }

  if (role === 'patient') {
    const address = document.getElementById('register-address').value.trim();
    const existing = state.patients.find(patient => patient.email.toLowerCase() === email);
    if (existing) {
      showToast('A patient with this email already exists.', 'error');
      return;
    }
    const patient = {
      id: `pat-${Date.now()}`,
      name,
      email,
      phone,
      address,
      password
    };
    state.patients.push(patient);
    state.currentUser = { ...patient, role };
  } else {
    const specialization = document.getElementById('register-specialization').value.trim();
    const experience = parseInt(document.getElementById('register-experience').value, 10);
    const hospital = document.getElementById('register-hospital').value.trim();
    const license = document.getElementById('register-license').value.trim();
    const existing = state.doctors.find(doc => doc.email.toLowerCase() === email);
    if (existing) {
      showToast('A doctor with this email already exists.', 'error');
      return;
    }
    const doctor = {
      id: `doc-${Date.now()}`,
      name,
      email,
      phone,
      specialization,
      hospital,
      rating: 4.4,
      experience,
      availability: 'Available Today',
      image: 'https://images.pexels.com/photos/5632399/pexels-photo-5632399.jpeg?w=160&h=160&fit=crop',
      bio: 'New doctor on our platform ready to help patients at home.',
      license,
      schedule: ['09:00 AM', '11:00 AM', '02:00 PM', '04:00 PM'],
      password
    };
    state.doctors.push(doctor);
    state.currentUser = { ...doctor, role };
  }

  localStorage.setItem(LOCAL_STORAGE_USER, JSON.stringify(state.currentUser));
  persistState();
  showToast('Registration successful, welcome!', 'success');
  renderHeader();
  renderDoctors();
  renderDashboard();
  navigateTo('dashboard');
}

function renderHeader() {
  const loginBtn = document.getElementById('nav-login');
  const dashboardBtn = document.getElementById('nav-dashboard');
  if (state.currentUser) {
    loginBtn.textContent = 'Logout';
    dashboardBtn.textContent = 'Dashboard';
    loginBtn.onclick = handleLogout;
    dashboardBtn.onclick = () => navigateTo('dashboard');
  } else {
    loginBtn.textContent = 'Register';
    dashboardBtn.textContent = 'Login';
    loginBtn.onclick = () => navigateTo('register');
    dashboardBtn.onclick = () => navigateTo('login');
  }
}

function handleLogout() {
  state.currentUser = null;
  localStorage.removeItem(LOCAL_STORAGE_USER);
  showToast('You have been logged out.', 'success');
  renderHeader();
  navigateTo('home');
}

function navigateTo(page) {
  location.hash = `#${page}`;
}

function handleRoute() {
  const hash = window.location.hash.slice(1) || 'home';

  if (hash.startsWith('detail-')) {
    const doctorId = hash.replace('detail-', '');
    renderDoctorDetail(doctorId);
    showPage('page-doctor-detail');
    return;
  }

  if (['dashboard', 'appointments', 'emergency'].includes(hash) && !state.currentUser) {
    showToast('Please login to access this section.', 'error');
    showPage('page-login');
    return;
  }

  const pageId = `page-${hash}`;
  if (document.getElementById(pageId)) {
    showPage(pageId);
  } else {
    showPage('page-home');
  }

  if (['about-section', 'faq-section', 'contact-section'].includes(hash)) {
    const target = document.getElementById(hash);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  if (hash === 'dashboard') renderDashboard();
  if (hash === 'appointments') renderAppointments();
  if (hash === 'emergency') renderEmergency();
}

function showPage(pageId) {
  document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
  const page = document.getElementById(pageId);
  if (page) page.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderHome() {
  const featured = document.getElementById('featured-doctors');
  featured.innerHTML = '';
  const doctors = state.doctors.slice(0, 3);
  doctors.forEach(doctor => {
    const card = document.createElement('article');
    card.className = 'service-card';
    card.innerHTML = `
      <figure>
        <img src="${doctor.image}" alt="${doctor.name}" />
        <div>
          <h3>${doctor.name}</h3>
          <small>${doctor.specialization}</small>
        </div>
      </figure>
      <p>${doctor.bio}</p>
      <p><strong>${doctor.availability}</strong></p>
    `;
    featured.appendChild(card);
  });
}

function renderDoctors() {
  const specializationSet = new Set();
  const hospitalSet = new Set();
  state.doctors.forEach(doc => {
    specializationSet.add(doc.specialization);
    hospitalSet.add(doc.hospital);
  });

  const specializationSelect = document.getElementById('filter-specialization');
  const hospitalSelect = document.getElementById('filter-hospital');
  const selectedSpecialization = state.filters.specialization;
  const selectedHospital = state.filters.hospital;

  specializationSelect.innerHTML = '<option value="">All Specializations</option>' + [...specializationSet].map(opt => `<option value="${opt}">${opt}</option>`).join('');
  hospitalSelect.innerHTML = '<option value="">All Hospitals</option>' + [...hospitalSet].map(opt => `<option value="${opt}">${opt}</option>`).join('');
  specializationSelect.value = selectedSpecialization;
  hospitalSelect.value = selectedHospital;

  const filtered = state.doctors.filter(doctor => {
    const searchText = state.filters.search.toLowerCase();
    const matchesSearch = !searchText || [doctor.name, doctor.specialization, doctor.hospital].some(value => value.toLowerCase().includes(searchText));
    const matchesSpecialization = !state.filters.specialization || doctor.specialization === state.filters.specialization;
    const matchesHospital = !state.filters.hospital || doctor.hospital === state.filters.hospital;
    const matchesExperience = !state.filters.experience || doctor.experience >= Number(state.filters.experience);
    const matchesRating = !state.filters.rating || doctor.rating >= Number(state.filters.rating);
    const matchesAvailability = !state.filters.available || doctor.availability.toLowerCase().includes('available');
    return matchesSearch && matchesSpecialization && matchesHospital && matchesExperience && matchesRating && matchesAvailability;
  });

  const cardList = document.getElementById('doctor-card-list');
  cardList.innerHTML = '';
  if (!filtered.length) {
    cardList.innerHTML = '<p>No doctors match your filters. Try adjusting the search or availability options.</p>';
    return;
  }

  filtered.forEach(doctor => {
    const card = document.createElement('article');
    card.className = 'doctor-card card-glow';
    card.innerHTML = `
      <figure>
        <img src="${doctor.image}" alt="${doctor.name}" />
        <div>
          <h3>${doctor.name}</h3>
          <small>${doctor.specialization} • ${doctor.hospital}</small>
        </div>
      </figure>
      <p>${doctor.bio}</p>
      <ul class="info-list">
        <li>Rating: ${doctor.rating.toFixed(1)} ★</li>
        <li>Experience: ${doctor.experience} years</li>
        <li>Status: ${doctor.availability}</li>
      </ul>
      <div class="button-row">
        <button class="btn btn-secondary" onclick="navigateTo('detail-${doctor.id}')">View Profile</button>
        <button class="btn btn-primary" onclick="handleBookNow('${doctor.id}')">Book Appointment</button>
      </div>
    `;
    cardList.appendChild(card);
  });
}

function handleBookNow(doctorId) {
  if (!state.currentUser) {
    showToast('Please login as a patient to book an appointment.', 'error');
    navigateTo('login');
    return;
  }
  if (state.currentUser.role !== 'patient') {
    showToast('Only patients can book appointments.', 'error');
    return;
  }
  navigateTo(`detail-${doctorId}`);
}

function renderDoctorDetail(doctorId) {
  const doctor = state.doctors.find(doc => doc.id === doctorId);
  if (!doctor) {
    showToast('Doctor not found.', 'error');
    navigateTo('doctors');
    return;
  }

  const detail = document.getElementById('doctor-detail-card');
  const upcomingSlots = doctor.schedule.map(slot => `<option value="${slot}">${slot}</option>`).join('');
  detail.innerHTML = `
    <div>
      <span class="eyebrow">Doctor Profile</span>
      <h2>${doctor.name}</h2>
      <p>${doctor.specialization} • ${doctor.hospital}</p>
      <p>${doctor.bio}</p>
      <div class="info-list">
        <li>Rating: ${doctor.rating.toFixed(1)} ★</li>
        <li>Experience: ${doctor.experience} years</li>
        <li>License: ${doctor.license}</li>
        <li>Availability: ${doctor.availability}</li>
      </div>
    </div>
    <div class="detail-booking card-glow">
      <h3>Book an Appointment</h3>
      <form id="booking-form">
        <label>Date
          <input id="booking-date" type="date" min="${getFormattedDate()}" value="${getFormattedDate()}" required />
        </label>
        <label>Time slot
          <select id="booking-time" required>
            ${upcomingSlots}
          </select>
        </label>
        <label>Details
          <textarea id="booking-notes" rows="4" placeholder="Share any symptoms or health concerns"></textarea>
        </label>
        <button type="submit" class="btn btn-primary">Submit Booking</button>
      </form>
    </div>
  `;

  document.getElementById('booking-form').addEventListener('submit', event => submitBooking(event, doctorId));
}

function submitBooking(event, doctorId) {
  event.preventDefault();
  if (!state.currentUser || state.currentUser.role !== 'patient') {
    showToast('Please login as a patient to book an appointment.', 'error');
    navigateTo('login');
    return;
  }

  const date = document.getElementById('booking-date').value;
  const time = document.getElementById('booking-time').value;
  const notes = document.getElementById('booking-notes').value.trim();

  if (!date || !time) {
    showToast('Please select a date and time slot.', 'error');
    return;
  }

  const appointment = {
    appointmentId: `apt-${Date.now()}`,
    patientId: state.currentUser.id,
    doctorId,
    date,
    time,
    status: 'Pending',
    notes
  };
  state.appointments.unshift(appointment);
  persistState();
  addNotification(`Appointment requested with ${getDoctorById(doctorId).name} on ${date} at ${time}.`, 'booking');
  addNotification(`New appointment request from ${state.currentUser.name}.`, 'emergency', true);
  showToast('Appointment requested successfully. The doctor will review and update status.', 'success');
  renderAppointments();
  navigateTo('appointments');
}

function renderDashboard() {
  if (!state.currentUser) return;

  const title = document.getElementById('dashboard-title');
  const subtitle = document.getElementById('dashboard-subtitle');
  const widgets = document.getElementById('dashboard-widgets');
  const mainPanel = document.getElementById('dashboard-main');
  const notificationsPanel = document.getElementById('dashboard-notifications');

  const user = state.currentUser;
  if (user.role === 'patient') {
    title.textContent = `Hello, ${user.name}`;
    subtitle.textContent = 'Your patient dashboard provides appointments, requests, and care updates.';
    const upcoming = getUserAppointments(user.id, 'patient').filter(apt => ['Pending', 'Accepted'].includes(apt.status)).length;
    const total = getUserAppointments(user.id, 'patient').length;
    const emergencies = state.emergencies.filter(item => item.patientId === user.id).length;
    const unread = state.notifications.length;
    widgets.innerHTML = renderWidget('Upcoming Appointments', upcoming, 'Pending and accepted bookings');
    widgets.innerHTML += renderWidget('Total Bookings', total, 'All appointment requests');
    widgets.innerHTML += renderWidget('Emergency Requests', emergencies, 'Home visit incidents');
    widgets.innerHTML += renderWidget('Notifications', unread, 'Recent updates and alerts');

    mainPanel.innerHTML = `<div class="panel">
      <h3>Upcoming Appointments</h3>
      ${renderAppointmentList(user.id, 'patient', ['Pending', 'Accepted'])}
    </div>
    <div class="panel">
      <h3>Recent Activity</h3>
      <p>Manage your care requests, view doctor responses, and keep your profile up to date.</p>
    </div>`;
  } else {
    title.textContent = `Dr. ${user.name}`;
    subtitle.textContent = 'Your doctor dashboard tracks schedule, appointments, and patient requests.';
    const today = getTodayAppointments(user.id, 'doctor').length;
    const upcoming = getUserAppointments(user.id, 'doctor').filter(apt => apt.status === 'Accepted').length;
    const completed = getUserAppointments(user.id, 'doctor').filter(apt => apt.status === 'Completed').length;
    const urgent = state.emergencies.filter(item => item.status === 'Pending').length;
    widgets.innerHTML = renderWidget('Today’s Appointments', today, 'Scheduled for today');
    widgets.innerHTML += renderWidget('Upcoming Visits', upcoming, 'Accepted future bookings');
    widgets.innerHTML += renderWidget('Completed Cases', completed, 'Finished appointments');
    widgets.innerHTML += renderWidget('Emergency Alerts', urgent, 'Pending emergency requests');

    mainPanel.innerHTML = `<div class="panel">
      <h3>Today's Schedule</h3>
      ${renderAppointmentList(user.id, 'doctor', ['Pending', 'Accepted', 'Completed'])}
    </div>
    <div class="panel">
      <h3>Emergency Requests</h3>
      ${renderEmergencyList('doctor')}
    </div>`;
  }

  notificationsPanel.innerHTML = state.notifications.slice(0, 5).map(note => `
    <div class="notification-item">
      <h4>${note.message}</h4>
      <p>${new Date(note.time).toLocaleString()}</p>
    </div>
  `).join('') || '<p>No recent notifications.</p>';
}

function renderWidget(title, value, description) {
  return `
    <article class="widget-card">
      <p>${title}</p>
      <h3>${value}</h3>
      <p>${description}</p>
    </article>
  `;
}

function getDoctorById(id) {
  return state.doctors.find(doc => doc.id === id) || { name: 'Unknown' };
}

function getPatientById(id) {
  return state.patients.find(patient => patient.id === id) || { name: 'Unknown' };
}

function getUserAppointments(userId, role) {
  return state.appointments.filter(apt => role === 'patient' ? apt.patientId === userId : apt.doctorId === userId).sort((a,b) => new Date(a.date) - new Date(b.date));
}

function getTodayAppointments(userId, role) {
  const today = getFormattedDate();
  return getUserAppointments(userId, role).filter(apt => apt.date === today);
}

function renderAppointmentList(userId, role, statuses) {
  const appointments = getUserAppointments(userId, role).filter(apt => statuses.includes(apt.status));
  if (!appointments.length) return '<p>No appointments found.</p>';

  return appointments.map(apt => {
    const doctor = getDoctorById(apt.doctorId);
    const patient = getPatientById(apt.patientId);
    const label = role === 'patient' ? 
      `<strong>${doctor.name}</strong> • ${doctor.specialization}` :
      `<strong>${patient.name}</strong> • ${patient.address}`;
    const controls = renderAppointmentControls(apt, role);
    return `
      <div class="appointment-card ${apt.status.toLowerCase()}">
        <h3>${label}</h3>
        <p>Date: ${apt.date} • Time: ${apt.time}</p>
        <p>Status: <span class="status-pill ${apt.status.toLowerCase()}">${apt.status}</span></p>
        ${controls}
      </div>
    `;
  }).join('');
}

function renderAppointmentControls(apt, role) {
  if (role === 'patient') {
    if (['Pending', 'Accepted'].includes(apt.status)) {
      return `<button class="btn btn-secondary" onclick="cancelAppointment('${apt.appointmentId}')">Cancel Appointment</button>`;
    }
    return '';
  }
  if (role === 'doctor') {
    if (apt.status === 'Pending') {
      return `
        <div class="button-row">
          <button class="btn btn-secondary" onclick="updateAppointmentStatus('${apt.appointmentId}', 'Rejected')">Reject</button>
          <button class="btn btn-primary" onclick="updateAppointmentStatus('${apt.appointmentId}', 'Accepted')">Accept</button>
        </div>
      `;
    }
    if (apt.status === 'Accepted') {
      return `<button class="btn btn-primary" onclick="updateAppointmentStatus('${apt.appointmentId}', 'Completed')">Mark Completed</button>`;
    }
  }
  return '';
}

function updateAppointmentStatus(appointmentId, status) {
  const appointment = state.appointments.find(item => item.appointmentId === appointmentId);
  if (!appointment) return;
  appointment.status = status;
  persistState();
  const patient = getPatientById(appointment.patientId);
  const doctor = getDoctorById(appointment.doctorId);
  addNotification(`Appointment ${status.toLowerCase()} with ${doctor.name} for ${patient.name}.`, 'booking');
  showToast(`Appointment status updated to ${status}.`, 'success');
  renderDashboard();
  renderAppointments();
}

function cancelAppointment(appointmentId) {
  const appointment = state.appointments.find(item => item.appointmentId === appointmentId);
  if (!appointment) return;
  appointment.status = 'Cancelled';
  persistState();
  addNotification(`Appointment cancelled by ${state.currentUser.name}.`, 'booking');
  showToast('Your appointment has been cancelled.', 'success');
  renderAppointments();
}

function renderAppointments() {
  const content = document.getElementById('appointments-content');
  if (!state.currentUser) return;
  const role = state.currentUser.role;
  const isPatient = role === 'patient';
  const title = isPatient ? 'My Appointments' : 'Patient Appointments';
  const upcoming = getUserAppointments(state.currentUser.id, role).filter(apt => ['Pending', 'Accepted'].includes(apt.status));
  const history = getUserAppointments(state.currentUser.id, role).filter(apt => ['Completed', 'Rejected', 'Cancelled'].includes(apt.status));

  content.innerHTML = `
    <div class="appointment-section">
      <h3>Upcoming Appointments</h3>
      ${upcoming.length ? upcoming.map(apt => renderAppointmentSummary(apt, role)).join('') : '<p>No upcoming appointments.</p>'}
    </div>
    <div class="appointment-section">
      <h3>Previous Appointments</h3>
      ${history.length ? history.map(apt => renderAppointmentSummary(apt, role)).join('') : '<p>No previous appointments.</p>'}
    </div>
  `;
}

function renderAppointmentSummary(apt, role) {
  const doctor = getDoctorById(apt.doctorId);
  const patient = getPatientById(apt.patientId);
  const subject = role === 'patient' ? doctor.name : patient.name;
  const subtitle = role === 'patient' ? `${doctor.specialization}` : `${doctor.address}`;
  return `
    <div class="appointment-card ${apt.status.toLowerCase()}">
      <h3>${subject}</h3>
      <p>${subtitle}</p>
      <p>${apt.date} • ${apt.time}</p>
      <p>Status: <span class="status-pill ${apt.status.toLowerCase()}">${apt.status}</span></p>
      ${renderAppointmentControls(apt, role)}
    </div>
  `;
}

function renderEmergency() {
  const content = document.getElementById('emergency-content');
  if (!state.currentUser) return;
  if (state.currentUser.role === 'patient') {
    content.innerHTML = `
      <div class="emergency-panel">
        <h3>Emergency Request Form</h3>
        <form id="emergency-form">
          <div class="form-grid">
            <label>Name
              <input id="emergency-name" type="text" value="${state.currentUser.name}" readonly />
            </label>
            <label>Phone
              <input id="emergency-phone" type="tel" value="${state.currentUser.phone}" readonly />
            </label>
            <label>Address
              <input id="emergency-address" type="text" value="${state.currentUser.address || ''}" required />
            </label>
            <label>Emergency Type
              <input id="emergency-type" type="text" placeholder="Injury, fever, pain" required />
            </label>
            <label>Priority</label>
            <select id="emergency-priority" required>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Critical">Critical</option>
            </select>
            <label>Notes
              <textarea id="emergency-notes" rows="4" placeholder="Describe symptoms or urgent needs"></textarea>
            </label>
          </div>
          <button type="submit" class="btn btn-primary">Submit Emergency Request</button>
        </form>
      </div>
      <div class="emergency-panel">
        <h3>Your Emergency Requests</h3>
        ${renderEmergencyList('patient')}
      </div>
    `;
    document.getElementById('emergency-form').addEventListener('submit', submitEmergencyRequest);
  } else {
    content.innerHTML = `
      <div class="emergency-panel">
        <h3>Pending Emergency Requests</h3>
        ${renderEmergencyList('doctor')}
      </div>
    `;
  }
}

function submitEmergencyRequest(event) {
  event.preventDefault();
  const address = document.getElementById('emergency-address').value.trim();
  const type = document.getElementById('emergency-type').value.trim();
  const priority = document.getElementById('emergency-priority').value;
  const notes = document.getElementById('emergency-notes').value.trim();

  if (!address || !type) {
    showToast('Please complete the emergency request form.', 'error');
    return;
  }

  const emergency = {
    emergencyId: `emr-${Date.now()}`,
    patientId: state.currentUser.id,
    priority,
    address,
    emergencyType: type,
    notes,
    status: 'Pending'
  };
  state.emergencies.unshift(emergency);
  persistState();
  addNotification('Emergency request submitted successfully.', 'emergency');
  showToast('Emergency request has been sent. Our doctors will review it immediately.', 'success');
  renderEmergency();
}

function renderEmergencyList(targetRole) {
  const emergencies = targetRole === 'doctor'
    ? state.emergencies
    : state.emergencies.filter(item => item.patientId === state.currentUser.id);

  if (!emergencies.length) {
    return '<p>No emergency requests available.</p>';
  }
  return emergencies.map(item => {
    const patient = getPatientById(item.patientId);
    const actions = targetRole === 'doctor' && item.status === 'Pending' ? `
      <div class="button-row">
        <button class="btn btn-secondary" onclick="updateEmergencyStatus('${item.emergencyId}', 'Rejected')">Reject</button>
        <button class="btn btn-primary" onclick="updateEmergencyStatus('${item.emergencyId}', 'Accepted')">Accept</button>
      </div>
    ` : '';
    return `
      <div class="appointment-card ${item.status.toLowerCase()}">
        <h3>${targetRole === 'doctor' ? patient.name : item.emergencyType}</h3>
        <p>Priority: <span class="status-pill ${item.priority.toLowerCase()}">${item.priority}</span></p>
        <p>Address: ${item.address}</p>
        <p>Status: <span class="status-pill ${item.status.toLowerCase()}">${item.status}</span></p>
        ${actions}
      </div>
    `;
  }).join('');
}

function updateEmergencyStatus(emergencyId, status) {
  const emergency = state.emergencies.find(item => item.emergencyId === emergencyId);
  if (!emergency) return;
  emergency.status = status;
  persistState();
  addNotification(`Emergency request ${status.toLowerCase()} by doctor.`, 'emergency');
  showToast(`Emergency request marked ${status}.`, 'success');
  renderEmergency();
}

function addNotification(message, category = 'info', silent = false) {
  const notification = {
    id: `note-${Date.now()}`,
    message,
    time: new Date().toISOString(),
    category
  };
  state.notifications.unshift(notification);
  if (state.notifications.length > 20) state.notifications.pop();
  persistState();
  if (!silent) renderDashboard();
}

function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 4200);
}

initializeApp();
