// script.js

let events = [];

function displayEvents() {
  const eventList = document.getElementById("eventList");

  if (events.length === 0) {
    eventList.innerHTML = "<p>No events added yet.</p>";
    return;
  }

  eventList.innerHTML = "";

  events.forEach((event, index) => {
    eventList.innerHTML += `
      <div class="event">
        <h3>${event.title}</h3>
        <p><b>Date:</b> ${event.date}</p>
        <p><b>Category:</b> ${event.category}</p>
        <p>${event.description}</p>
        <button onclick="deleteEvent(${index})">Delete</button>
      </div>
    `;
  });
}

function addEvent() {
  const title = document.getElementById("title").value;
  const date = document.getElementById("date").value;
  const category = document.getElementById("category").value;
  const description = document.getElementById("description").value;

  if (title === "" || date === "") {
    alert("Please fill all required fields!");
    return;
  }

  const newEvent = {
    title,
    date,
    category,
    description
  };

  events.push(newEvent);

  displayEvents();

  // Clear inputs
  document.getElementById("title").value = "";
  document.getElementById("date").value = "";
  document.getElementById("description").value = "";
}

function deleteEvent(index) {
  events.splice(index, 1);
  displayEvents();
}

function clearEvents() {
  events = [];
  displayEvents();
}

function addSample() {
  events.push(
    {
      title: "Tech Conference",
      date: "2026-06-15",
      category: "Conference",
      description: "A conference about latest technologies."
    },
    {
      title: "Football Match",
      date: "2026-07-01",
      category: "Sports",
      description: "Inter-college football tournament."
    }
  );

  displayEvents();
}

// Initial load
displayEvents();