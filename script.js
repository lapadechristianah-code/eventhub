const events = [
  {
    id: 1,
    title: "Abuja Music Fest",
    category: "Music",
    date: "Jan 10, 2027",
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
    title: "Sports - Football Viewing Party",
    category: "Sports",
    date: "Jan 18, 2027",
    location: "City Gate, Abuja",
    price: "₦2,000",
    desc: "Watch football with friends, enjoy music and food.",
    img: "images/sport.jpg",
  },
  {
    id: 5,
    title: "Afrobeat Night",
    category: "Music",
    date: "Jan 22, 2027",
    location: "National Gallery of Art, Abuja",
    price: "₦2,500",
    desc: "Dance to Afrobeat hits from talented Nigerian artists.",
    img: "images/afrobeat.jpg",
  },
  {
    id: 6,
    title: "Bootcamp",
    category: "Tech",
    date: "Jan 28, 2027",
    location: "Transcorp Hilton Abuja",
    price: "₦15,000",
    desc: "Hands-on bootcamp to learn tech skills and build projects.",
    img: "images/bootcamp.jpg",
  },
];

function displayEvents(eventsToShow = events) {
  const eventsGrid = document.getElementById("eventsGrid");
  eventsGrid.innerHTML = eventsToShow
    .map(
      (event) => `
    <div class="event-card">
      <div class="event-image"><img src="${event.img}" alt="${event.title}"></div>
      <div class="event-content">
        <h3>${event.title}</h3>
        <p>📅 ${event.date}</p>
        <p>📍 ${event.location}</p>
        <p>💰 ${event.price}</p>
        <p>${event.desc}</p>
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
    <p style="text-align: center;"><img src="${event.img}" alt="${event.title}" style="width: 100%; aspect-ratio: 16/9; object-fit: cover; border-radius: 8px;"></p>
    <p><strong>Category:</strong> ${event.category}</p>
    <p><strong>Date:</strong> ${event.date}</p>
    <p><strong>Location:</strong> ${event.location}</p>
    <p><strong>Price:</strong> ${event.price}</p>
    <p><strong>Description:</strong> ${event.desc}</p>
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
        <div class="event-image"><img src="${event.img}" alt="${event.title}"></div>
        <div class="event-content">
          <h3>${event.title}</h3>
          <p>📅 ${event.date}</p>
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
