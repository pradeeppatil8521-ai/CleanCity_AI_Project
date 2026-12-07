document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("civic-form");
  const photoInput = document.getElementById("issue-photo");
  const photoPreview = document.getElementById("photo-preview");
  const ticketList = document.getElementById("ticket-list");
  const ticketCount = document.getElementById("ticket-count");

  let tickets = [
    { id: 101, category: "Overflowing Public Dustbin", location: "FC Road Corner, Ward 14", priority: "High Priority", resolved: false },
    { id: 102, category: "Blocked Storm Drain", location: "Aundh Bus Stop Lane", priority: "Medium Priority", resolved: false },
    { id: 103, category: "Illegal Open Garbage Dump", location: "Baner Balewadi Link", priority: "Cleaned", resolved: true }
  ];

  photoInput.addEventListener("change", (e) => {
    if (e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (ev) => { photoPreview.src = ev.target.result; photoPreview.hidden = false; };
      reader.readAsDataURL(e.target.files[0]);
    }
  });

  function renderTickets() {
    const active = tickets.filter(t => !t.resolved).length;
    ticketCount.textContent = `${active} Active Tickets`;

    ticketList.innerHTML = tickets.map(t => `
      <article class="ticket-card ${t.resolved ? "resolved" : ""}">
        <div>
          <span class="st-pill ${t.resolved ? "done" : ""}">${t.resolved ? "✅ Resolved" : "⏳ " + t.priority}</span>
          <h3 style="font-size:1rem; margin-top:4px;">${t.category}</h3>
          <p>📍 ${t.location} &bull; Ticket #CC-${t.id}</p>
        </div>
        ${t.resolved ? "" : `<button type="button" class="btn-resolve" data-res="${t.id}">Mark Cleaned</button>`}
      </article>
    `).join("");

    document.querySelectorAll("[data-res]").forEach(btn => {
      btn.addEventListener("click", () => {
        const item = tickets.find(x => x.id === Number(btn.dataset.res));
        if (item) { item.resolved = true; renderTickets(); }
      });
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    tickets.unshift({
      id: Math.floor(200 + Math.random() * 800),
      category: document.getElementById("issue-cat").value,
      location: document.getElementById("issue-loc").value.trim(),
      priority: "AI High Priority",
      resolved: false
    });
    form.reset();
    photoPreview.hidden = true;
    renderTickets();
  });

  renderTickets();
});