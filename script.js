const events = [
  {
    id: 1,
    title: "Abuja Music Fest",
    category: "Music",
    date: "Dec 20, 2026",
    location: "Eagle Square, Abuja",
    price: "Free",
    desc: "Live performances from top Nigerian artists.",
    img: "images/music.jpg",
  },
  {
    id: 2,
    title: "Tech Summit Abuja",
    category: "Tech",
    date: "Jan 15, 2027",
    location: "Transcorp Hilton, Abuja",
    price: "₦5,000",
    desc: "Learn web development, AI and startups from experts.",
    img: "images/tech.jpg",
  },
  {
    id: 3,
    title: "Abuja Food Festival",
    category: "Food",
    date: "Jan 25, 2027",
    location: "Jabi Lake Mall",
    price: "₦2,000",
    desc: "Taste local and international dishes.",
    img: "images/food.jpg",
  },
  {
    id: 4,
    title: "City Marathon",
    category: "Sports",
    date: "Feb 5, 2027",
    location: "Central Area, Abuja",
    price: "Free",
    desc: "5km and 10km run for everyone.",
    img: "images/sport.jpg",
  },
  {
    id: 5,
    title: "Afrobeats Night",
    category: "Music",
    date: "Feb 14, 2027",
    location: "Blake Resort, Abuja",
    price: "₦3,000",
    desc: "A night of Afrobeats, dance and fun.",
    img: "images/afrobeat.jpg",
  },
  {
    id: 6,
    title: "Web Dev Bootcamp",
    category: "Tech",
    date: "Feb 20, 2027",
    location: "Online / Abuja",
    price: "Free",
    desc: "Practical HTML, CSS and JavaScript training.",
    img: "images/bootcamp.jpg",
  },
];
let currentCategory = "All";
let selectedEvent = null;
let myRegistrations = JSON.parse(localStorage.getItem("myEvents")) || [];

function displayEvents(list) {
  const container = document.getElementById("eventList");
  container.innerHTML = "";
  list.forEach((ev) => {
    container.innerHTML += `
      <div class="event-card" onclick="showDetails(${ev.id})">
        <img src="${ev.img}" alt="${ev.title}">
        <div class="info">
          <h3>${ev.title}</h3>
          <p>📅 ${ev.date} | 📍 ${ev.location}</p>
          <p>Category: ${ev.category} | Price: ${ev.price}</p>
          <button>View Details</button>
        </div>
      </div>`;
  });
}
function filterCategory(cat) {
  currentCategory = cat;
  document
    .querySelectorAll(".categories button")
    .forEach((b) => b.classList.remove("active"));
  event.target.classList.add("active");
  applyFilters();
}
function filterEvents() {
  applyFilters();
}
function applyFilters() {
  const search = document.getElementById("searchInput").value.toLowerCase();
  let filtered = events.filter(
    (e) =>
      (currentCategory === "All" || e.category === currentCategory) &&
      e.title.toLowerCase().includes(search),
  );
}
function showDetails(id) {
  selectedEvent = events.find((e) => e.id === id);
  document.getElementById("detailsContent").innerHTML =
    `<h2>${selectedEvent.title}</h2><p>📅 ${selectedEvent.date}</p><p>📍 ${selectedEvent.location}</p><p>Category: ${selectedEvent.category} | Price: ${selectedEvent.price}</p><p>${selectedEvent.desc}</p>`;
  document.getElementById("detailsModal").style.display = "flex";
}
function closeModal() {
  document.getElementById("detailsModal").style.display = "none";
}
function openRegister() {
  closeModal();
  document.getElementById("registerModal").style.display = "flex";
}
function closeRegister() {
  document.getElementById("registerModal").style.display = "none";
}
function submitRegistration(e) {
  e.preventDefault();
  const name = document.getElementById("userName").value;
  const email = document.getElementById("userEmail").value;
  if (!name || !email) {
    alert("Please fill all fields");
    return;
  }
  myRegistrations.push({ ...selectedEvent, name, email });
  localStorage.setItem("myEvents", JSON.stringify(myRegistrations));
  document.getElementById("confirmMsg").innerText =
    "Registration Successful! See you at " + selectedEvent.title;
  document.getElementById("regForm").reset();
  setTimeout(() => {
    closeRegister();
    showSection("dashboard");
    displayMyEvents();
  }, 1500);
}
function showSection(section) {
  document.getElementById("home").style.display =
    section === "home" ? "block" : "none";
  document.getElementById("dashboard").style.display =
    section === "dashboard" ? "block" : "none";
  if (section === "dashboard") displayMyEvents();
}
function displayMyEvents() {
  const container = document.getElementById("myEvents");
  const noEvents = document.getElementById("noEvents");
  if (myRegistrations.length === 0) {
    container.innerHTML = "";
    noEvents.style.display = "block";
    return;
  }
  noEvents.style.display = "none";
  container.innerHTML = myRegistrations
    .map(
      (ev) =>
        `<div style="background:white; padding:15px; margin:10px 0; border-radius:10px;"><h3>${ev.title}</h3><p>${ev.date} - ${ev.location}</p><p>Registered as: ${ev.name} (${ev.email})</p></div>`,
    )
    .join("");
}
displayEvents(events);
