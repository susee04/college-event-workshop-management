// Dummy event data
const EVENTS = [
  {
    id: 1,
    title: "Fall Sports Festival",
    description: "Join us for a day of friendly competition and fun! Participate in various sports activities including soccer, volleyball, ultimate frisbee.",
    date: "Oct 20, 2025 11:00 AM",
    location: "Campus Sports Fields",
    image_url: "https://i.ibb.co/8nWb8TCn/Screenshot-2025-10-23-145343.png"
  },
  {
    id: 2,
    title: "Career Fair 2025",
    description: "Connect with over 50 employers seeking talented students for internships and full-time positions. Workshops on resume building and interview skills will be held.",
    date: "Oct 28, 2025 10:00 AM",
    location: "Student Union Ballroom",
    image_url: "https://i.ibb.co/YJBLVsq/Screenshot-2025-10-23-145404.png"
  },
  {
    id: 3,
    title: "Student Art Exhibition Opening",
    description: "Celebrate the creativity of our students at the annual Student Art Exhibition. Featuring works across mediums including painting, sculpture, photography and digital art. Refreshments provided.",
    date: "Nov 01, 2025 06:00 PM",
    location: "Campus Art Gallery",
    image_url: "https://i.ibb.co/ch1Ygd47/Screenshot-2025-10-23-145418.png"
  },
  {
    id: 4,
    title: "Tech Innovation Workshop",
    description: "Hands-on workshop exploring emerging technologies like AI, IoT, robotics and more. Designed for students from all disciplines to innovate together.",
    date: "Nov 10, 2025 01:00 PM",
    location: "Engineering Building, Room 203",
    image_url: "https://i.ibb.co/MyvSXcHL/Screenshot-2025-10-23-145430.png"
  },
  {
    id: 5,
    title: "Leadership & Networking Evening",
    description: "An evening of networking with industry leaders and alumni. Develop your leadership potential and expand your network over light refreshments.",
    date: "Nov 17, 2025 05:30 PM",
    location: "Campus Conference Hall",
    image_url: "https://i.ibb.co/Q7zHr9bz/Screenshot-2025-10-23-145447.png"
  },
  {
    id: 6,
    title: "Wellness & Stress Management Seminar",
    description: "Learn effective strategies for managing academic and personal stress. This interactive seminar will provide practical tools and resources to promote mental well-being.",
    date: "Nov 22, 2025 03:00 PM",
    location: "Health Services Center, Conference Room",
    image_url: "https://i.ibb.co/67fXSCZX/Screenshot-2025-10-23-145447.png"
  }
];

// Navigation and view switching
document.querySelectorAll('[data-view]').forEach(el => {
  el.addEventListener('click', e => {
    e.preventDefault();
    const view = el.getAttribute('data-view');
    if (view) {
      showView(view);
    }
  });
});

function showView(viewId) {
  document.querySelectorAll('.view-section').forEach(sec => {
    sec.classList.add('d-none');
  });
  const target = document.getElementById(viewId);
  if (target) {
    target.classList.remove('d-none');
  }

  if (viewId === 'events') {
    renderEvents();
  }
}

// Populate events list
function renderEvents() {
  const container = document.getElementById('eventsContainer');
  container.innerHTML = '';
  EVENTS.forEach(ev => {
    const col = document.createElement('div');
    col.className = "col-md-4 mb-4";
    col.innerHTML = `
      <div class="card h-100 shadow-sm">
        <img src="${ev.image_url}" class="card-img-top" alt="${ev.title}">
        <div class="card-body">
          <h5 class="card-title">${ev.title}</h5>
          <p class="card-text">${ev.description.substring(0,100)}…</p>
          <p class="text-muted"><small>${ev.date} • ${ev.location}</small></p>
          <button class="btn btn-outline-primary" onclick="showDetail(${ev.id})">View Details</button>
        </div>
      </div>
    `;
    container.appendChild(col);
  });
}

// Event detail view with register logic and success message
function showDetail(id) {
  const ev = EVENTS.find(e => e.id === id);
  if (!ev) return;

  document.getElementById('detailTitle').innerText = ev.title;
  document.getElementById('detailDescription').innerText = ev.description;
  document.getElementById('detailDate').innerText = ev.date;
  document.getElementById('detailLocation').innerText = ev.location;
  document.getElementById('detailImage').src = ev.image_url;

  const msgEl = document.getElementById('registeredMsg');
  msgEl.classList.add('d-none');
  msgEl.classList.remove('alert', 'alert-success');

  const btn = document.getElementById('registerBtn');
  btn.onclick = () => {
    msgEl.innerText = "Registered successfully!";
    msgEl.classList.remove('d-none');
    msgEl.classList.add('alert', 'alert-success');
  };

  showView('eventDetail');
}

// Login form (dummy always succeeds)
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    showView('home');
  });
}

// ✅ Check login state on page load
document.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("isLoggedIn") !== "true") {
    // Not logged in → redirect to login page
    window.location.href = "login.html";
  } else {
    // Already logged in → Show success alert on arrival
    const successMsg = document.createElement("div");
    successMsg.className = "alert alert-success text-center position-fixed top-0 start-50 translate-middle-x mt-3";
    successMsg.style.zIndex = "9999";
    successMsg.textContent = "✅ Successfully Logged In!";
    document.body.appendChild(successMsg);
    setTimeout(() => successMsg.remove(), 2000);
  }
});

// ✅ Logout handler
function logout() {
  localStorage.removeItem("isLoggedIn");
  window.location.href = "login.html";
}

