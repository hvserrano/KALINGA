// ============================================================
//  KALINGA — Republic Digital ID 2076
// ============================================================

// ---------- LOGIN PAGE ----------
const loginForm = document.getElementById('loginForm');

if (loginForm) {
  loginForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const citizenId = document.getElementById('citizenId').value.trim();
    const selected = document.querySelector('input[name="sex"]:checked');
    const error = document.getElementById('error');

    if (!citizenId) {
      error.textContent = 'Please enter your Citizen ID number.';
      return;
    }

    if (!selected) {
      error.textContent = 'Please select your assigned sex to continue.';
      return;
    }

    localStorage.setItem('kalingaSex', selected.value);
    localStorage.setItem('kalingaId', citizenId);

    window.location.href = 'dashboard.html';
  });
}

// ---------- DASHBOARD PAGE ----------
const dashboard = document.getElementById('dashboard');

if (dashboard) {
  const sex = localStorage.getItem('kalingaSex') || 'M';
  const citizenId = localStorage.getItem('kalingaId') || '2076-0418-0915';
  const isFemale = sex === 'F';

  // ID card
  document.getElementById('idNumber').textContent = citizenId;
  document.getElementById('idPhoto').src = isFemale ? 'images/female.jpeg' : 'images/male.jpeg';
  document.getElementById('idSex').textContent = sex;
  document.getElementById('idStatus').textContent = isFemale ? 'Dependent' : 'Head of Household #43294';
  document.getElementById('who').textContent = isFemale ? 'Female Citizen' : 'Male Citizen';

  // Bank account
  if (isFemale) {
    dashboard.classList.add('restricted');
	  document.getElementById('balance').textContent = '₱148,823.03';   // new line
    document.getElementById('balanceNote').textContent = 'Balance no longer available';
    document.getElementById('bankAlert').hidden = false;
  }

  // Services: [name, open to everyone?]
const services = [
  ['National ID Services', 'Active', 'Active'],
  ['Healthcare Records',   'Active', 'Monitored'],
  ['Bank and Payments',    'Active', 'Restricted'],
  ['Messaging',            'Monitored', 'Monitored'],
  ['Library and Books',    'Active', 'Monitored'],
  ['Travel Permits',       'Active', 'Restricted']
];

const pillClass = { Active: 'ok', Monitored: 'watch', Restricted: 'no' };

document.getElementById('services').innerHTML = services.map(function ([name, male, female]) {
  const status = isFemale ? female : male;
  return `<li class="${status === 'Restricted' ? 'off' : ''}">
            <span>${name}</span>
            <span class="pill ${pillClass[status]}">${status}</span>
          </li>`;
}).join('');
}