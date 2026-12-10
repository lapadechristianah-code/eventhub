const events = [
  {
    id: 1,
    title: "Abuja Music Fest",
    category: "Music",
    date: "2027-01-10",
    time: "6:00 PM",
    location: "Abuja National Stadium",
    price: 5000,
    description:
      "Join us for a night of amazing music with top Nigerian artists and performers.",
    image: "images/afrobeat.jpg",
  },
  {
    id: 2,
    title: "Tech Summit Abuja",
    category: "Tech",
    date: "2027-01-15",
    time: "9:00 AM",
    location: "Eagle Square, Abuja",
    price: 10000,
    description:
      "Learn about latest technology trends, AI, and innovation from industry experts.",
    image: "images/bootcamp.jpg",
  },
  {
    id: 3,
    title: "Abuja Food Festival",
    category: "Food",
    date: "2027-01-18",
    time: "12:00 PM",
    location: "Jabi Lake Mall, Abuja",
    price: 3000,
    description:
      "Taste delicious foods from different cultures and enjoy cooking demonstrations.",
    image: "images/food.jpg",
  },
  {
    id: 4,
    title: "Sports - Football Viewing Party",
    category: "Sports",
    date: "2027-01-21",
    time: "6:00 AM",
    location: "City Gate, Abuja",
    price: 2000,
    description:
      "Watch football with friends, enjoy music and food at our viewing party.",
    image: "images/football.jpg",
  },
  {
    id: 5,
    title: "Afrobeat Night",
    category: "Music",
    date: "2027-01-24",
    time: "10:00 AM",
    location: "National Gallery of Art, Abuja",
    price: 2500,
    description: "Dance to Afrobeat hits from talented Nigerian artists.",
    image: "images/afrobeat.jpg",
  },
  {
    id: 6,
    title: "Bootcamp",
    category: "Tech",
    date: "2027-01-28",
    time: "8:00 PM",
    location: "Transcorp Hilton Abuja",
    price: 15000,
    description:
      "Hands-on bootcamp to learn tech skills, build projects and meet mentors.",
    image: "images/bootcamp.jpg",
  },
];

function displayEvents(eventsToShow = events) {
  const eventsGrid = document.getElementById("eventsGrid");
  eventsGrid.innerHTML = eventsToShow
    .map(
      (event) => `
    <div class="event-card">
      <div class="event-image"><img src="${event.image}" alt="${event.title}"></div>
      <div class="event-content">
        <h3>${event.title}</h3>
        <p>📅 ${event.date} • ${event.time}</p>
        <p>📍 ${event.location}</p>
        <p>💰 ₦${event.price.toLocaleString()}</p>
        <p>${event.description}</p>
        <p>Category: ${event.category}</p>
        <button class="view-btn" onclick="viewDetails(${event.id})">View Details</button>
        <button class="register-btn" onclick="showRegistration(${event.id})">Register Now</button>
      </div>
    </div>
  `,
    )
    .join("");
}

let currentCategory = "All";

function filterCategory(category) {
  currentCategory = category;
  document.querySelectorAll(".filters button").forEach((button) => {
    button.classList.remove("active");
  });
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
  displayEvents(filtered);
}

function viewDetails(eventId) {
  const event = events.find((e) => e.id === eventId);
  document.getElementById("modalTitle").textContent = event.title;
  document.getElementById("modalBody").innerHTML = `
    <p style="text-align: center;"><img src="${event.image}" alt="${event.title}" style="width: 100%; aspect-ratio: 16/9; object-fit: cover; border-radius: 8px;"></p>
    <p><strong>Category:</strong> ${event.category}</p>
    <p><strong>Date:</strong> ${event.date}</p>
    <p><strong>Time:</strong> ${event.time}</p>
    <p><strong>Location:</strong> ${event.location}</p>
    <p><strong>Price:</strong> ₦${event.price.toLocaleString()}</p>
    <p><strong>Description:</strong> ${event.description}</p>
    <button class="register-btn" onclick="closeModal(); showRegistration(${event.id})">Register Now</button>
  `;
  document.getElementById("eventModal").style.display = "block";
}

function closeModal() {
  document.getElementById("eventModal").style.display = "none";
}

function showRegistration(eventId) {
  const event = events.find((e) => e.id === eventId);
  document.getElementById("registerEventId").value = eventId;
  document.getElementById("registerTitle").textContent =
    "Register for " + event.title;
  document.getElementById("registerModal").style.display = "block";
}

function closeRegisterModal() {
  document.getElementById("registerModal").style.display = "none";
}

function registerForEvent(event) {
  event.preventDefault();
  const eventId = document.getElementById("registerEventId").value;
  const name = document.getElementById("registerName").value;
  const email = document.getElementById("registerEmail").value;
  const phone = document.getElementById("registerPhone").value;
  let registered = JSON.parse(localStorage.getItem("registeredEvents")) || [];
  registered.push({ eventId: eventId, name, email, phone });
  localStorage.setItem("registeredEvents", JSON.stringify(registered));
  closeRegisterModal();
  alert("You have successfully registered!");
  displayMyEvents();
}

function displayMyEvents() {
  let registered = JSON.parse(localStorage.getItem("registeredEvents")) || [];
  const myEventsGrid = document.getElementById("myEventsGrid");
  if (registered.length === 0) {
    myEventsGrid.innerHTML =
      "<p>You have not registered for any events yet.</p>";
    return;
  }
  myEventsGrid.innerHTML = registered
    .map((reg) => {
      const event = events.find((e) => e.id == reg.eventId);
      return `
      <div class="event-card">
        <div class="event-image"><img src="${event.image}" alt="${event.title}"></div>
        <div class="event-content">
          <h3>${event.title}</h3>
          <p>📅 ${event.date} • ${event.time}</p>
          <p>📍 ${event.location}</p>
          <p>👤 ${reg.name}</p>
          <p>📧 ${reg.email}</p>
        </div>
      </div>
    `;
    })
    .join("");
}

displayEvents();
displayMyEvents();
