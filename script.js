// All our events
var events = [
  { id: 1, title: "Abuja Music Fest", category: "Music", date: "Jan 10, 2027", location: "Eagle Square, Abuja", price: "Free", desc: "Live performances from top Nigerian artists.", img: "images/music.jpg" },
  { id: 2, title: "Tech Summit Abuja", category: "Tech", date: "Jan 15, 2027", location: "Transcorp Hilton, Abuja", price: "₦5,000", desc: "Learn web development, AI and startups from experts.", img: "images/tech.jpg" },
  { id: 3, title: "Abuja Food Festival", category: "Food", date: "Jan 25, 2027", location: "Jabi Lake Mall", price: "₦2,000", desc: "Taste local and international dishes.", img: "images/food.jpg" },
  { id: 4, title: "Football Viewing Party", category: "Sports", date: "Jan 18, 2027", location: "City Gate, Abuja", price: "₦2,000", desc: "Watch football with friends, enjoy music and food.", img: "images/sport.jpg" },
  { id: 5, title: "Afrobeat Night", category: "Music", date: "Jan 22, 2027", location: "National Gallery, Abuja", price: "₦2,500", desc: "Dance to Afrobeat hits from talented Nigerian artists.", img: "images/afrobeat.jpg" },
  { id: 6, title: "Bootcamp", category: "Tech", date: "Jan 28, 2027", location: "Transcorp Hilton Abuja", price: "₦15,000", desc: "Hands-on bootcamp to learn tech skills and build projects.", img: "images/bootcamp.jpg" }
];

var currentEventId = 0;
var currentCategory = "All";

// This function shows events on the home page
function displayEvents(list) {
  if (!list) {
    list = events;
  }

  var html = "";
  for (var i = 0; i < list.length; i++) {
    var e = list[i];
    html = html + '<div class="event-card">';
    html = html + '<img src="' + e.img + '" alt="' + e.title + '">';
    html = html + '<div class="event-content">';
    html = html + '<h3>' + e.title + '</h3>';
    html = html + '<p>Date: ' + e.date + '</p>';
    html = html + '<p>Location: ' + e.location + '</p>';
    html = html + '<p>Price: ' + e.price + '</p>';
    html = html + '<p>' + e.desc + '</p>';
    html = html + '<p>Category: ' + e.category + '</p>';
    html = html + '<button class="view-btn" onclick="viewDetails(' + e.id + ')">View Details</button>';
    html = html + '<button class="register-btn" onclick="openRegisterFromCard(' + e.id + ')">Register Now</button>';
    html = html + '</div>';
    html = html + '</div>';
  }

  document.getElementById("eventList").innerHTML = html;
}

// When a category button is clicked
function filterCategory(category) {
  currentCategory = category;
  filterEvents();
}

// When user types in the search box
function filterEvents() {
  var searchText = document.getElementById("searchInput").value.toLowerCase();
  var filtered = [];

  for (var i = 0; i < events.length; i++) {
    var e = events[i];
    var matchCategory = false;
    if (currentCategory == "All" || e.category == currentCategory) {
      matchCategory = true;
    }
    var matchSearch = false;
    if (e.title.toLowerCase().indexOf(searchText) != -1) {
      matchSearch = true;
    }
    if (matchCategory && matchSearch) {
      filtered.push(e);
    }
  }
  displayEvents(filtered);
}

// Show only one section at a time
function showSection(sectionId) {
  var sections = ["home", "dashboard", "about", "contact"];
  for (var i = 0; i < sections.length; i++) {
    document.getElementById(sections[i]).style.display = "none";
  }
  document.getElementById(sectionId).style.display = "block";

  if (sectionId == "dashboard") {
    displayMyEvents();
  }
}

// Find one event by its id
function findEvent(eventId) {
  for (var i = 0; i < events.length; i++) {
    if (events[i].id == eventId) {
      return events[i];
    }
  }
  return null;
}

// Show details popup
function viewDetails(eventId) {
  currentEventId = eventId;
  var found = findEvent(eventId);

  var html = "";
  html = html + "<h2>" + found.title + "</h2>";
  html = html + "<img src='" + found.img + "' style='width:100%; border-radius:8px;'>";
  html = html + "<p><b>Category:</b> " + found.category + "</p>";
  html = html + "<p><b>Date:</b> " + found.date + "</p>";
  html = html + "<p><b>Location:</b> " + found.location + "</p>";
  html = html + "<p><b>Price:</b> " + found.price + "</p>";
  html = html + "<p>" + found.desc + "</p>";

  document.getElementById("detailsContent").innerHTML = html;
  document.getElementById("detailsModal").style.display = "block";
}

function closeModal() {
  document.getElementById("detailsModal").style.display = "none";
}

function openRegister() {
  document.getElementById("detailsModal").style.display = "none";
  document.getElementById("registerModal").style.display = "block";
}

function openRegisterFromCard(eventId) {
  currentEventId = eventId;
  document.getElementById("registerModal").style.display = "block";
}

function closeRegister() {
  document.getElementById("registerModal").style.display = "none";
}

// When the register form is submitted
function submitRegistration(e) {
  e.preventDefault();

  var name = document.getElementById("userName").value;
  var email = document.getElementById("userEmail").value;
  var phone = document.getElementById("userPhone").value;

  var saved = localStorage.getItem("registeredEvents");
  var registered = [];
  if (saved) {
    registered = JSON.parse(saved);
  }

  var newReg = { eventId: currentEventId, name: name, email: email, phone: phone };
  registered.push(newReg);
  localStorage.setItem("registeredEvents", JSON.stringify(registered));

  document.getElementById("confirmMsg").innerHTML = "Thank you " + name + ", you have registered!";
  document.getElementById("regForm").reset();

  // Wait a little so user sees the message, then close
  setTimeout(function() {
    closeRegister();
    document.getElementById("confirmMsg").innerHTML = "";
    alert("You have successfully registered!");
    displayMyEvents();
  }, 800);
}

// Show events I registered for
function displayMyEvents() {
  var saved = localStorage.getItem("registeredEvents");
  var registered = [];
  if (saved) {
    registered = JSON.parse(saved);
  }

  if (registered.length == 0) {
    document.getElementById("noEvents").style.display = "block";
    document.getElementById("myEvents").innerHTML = "";
    return;
  }

  document.getElementById("noEvents").style.display = "none";

  var html = "";
  for (var i = 0; i < registered.length; i++) {
    var reg = registered[i];
    var found = findEvent(reg.eventId);
    if (found) {
      html = html + '<div class="event-card">';
      html = html + '<img src="' + found.img + '" alt="' + found.title + '">';
      html = html + '<div class="event-content">';
      html = html + '<h3>' + found.title + '</h3>';
      html = html + '<p>Date: ' + found.date + '</p>';
      html = html + '<p>Location: ' + found.location + '</p>';
      html = html + '<p>Name: ' + reg.name + '</p>';
      html = html + '<p>Email: ' + reg.email + '</p>';
      html = html + '</div>';
      html = html + '</div>';
    }
  }
  document.getElementById("myEvents").innerHTML = html;
}

// Run when page first loads
displayEvents();
displayMyEvents();
