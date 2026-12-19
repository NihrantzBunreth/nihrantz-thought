const ESSAYS = [
  {
    id: 1,
    category: "Philosophy",
    title: "On the Inner Citadel: Stillness in an Age of Perpetual Noise",
    date: "December 15, 2026",
    readTime: "6 min read",
    excerpt: "Marcus Aurelius wrote his Meditations not for an audience, but as a private fortress against the chaos of empire. What does it mean to cultivate that same quiet sovereignty over our attention today?",
    body: [
      "Every morning, before the city wakes, there is a brief interval in which the mind belongs entirely to itself. In the ancient world, the Stoics called this returning to the inner citadel—a deliberate retreat into reason before engaging with the demands of public life.",
      "Modernity, by contrast, treats attention as a public utility to be mined. We are invited to react before we have reflected, to speak before we have listened, and to mistake velocity for clarity.",
      "<blockquote>\"You have power over your mind—not outside events. Realize this, and you will find strength.\" — Marcus Aurelius</blockquote>",
      "To rebuild the inner citadel does not require withdrawing from society. Rather, it asks that we bring a measure of stillness into our engagements—choosing depth over volume, and principle over impulse."
    ]
  },
  {
    id: 2,
    category: "Society & Culture",
    title: "The Return of the Agora: Why Small Digital Spaces Matter",
    date: "December 8, 2026",
    readTime: "5 min read",
    excerpt: "When public discourse is optimized for outrage, the quiet personal essay becomes a radical act of civic hospitality.",
    body: [
      "In classical Athens, the Agora was neither a sterile lecture hall nor a shouting match; it was a shared square where citizens met to test ideas in conversation.",
      "Independent blogs and personal journals are the closest modern equivalent to that square. They are unhurried, accountable to a single voice, and free from the algorithmic incentives that reward division.",
      "<blockquote>\"I cannot teach anybody anything. I can only make them think.\" — Socrates</blockquote>",
      "When we write slowly and read attentively, we restore a measure of dignity to public thought."
    ]
  },
  {
    id: 3,
    category: "Literature",
    title: "Reading Slowly with Aristotle: On Eudaimonia and Craft",
    date: "November 29, 2026",
    readTime: "4 min read",
    excerpt: "Human flourishing is not a fleeting mood—it is an active practice shaped by habit, friendship, and the patient pursuit of excellence.",
    body: [
      "Aristotle begins the Nicomachean Ethics with a simple observation: every craft and every inquiry aims at some good. Yet we often confuse the tools of living with the art of living itself.",
      "Eudaimonia—often translated as flourishing—is not something stumbled upon by accident. It is cultivated daily through deliberate habit, intellectual honesty, and the company of good friends.",
      "<blockquote>\"We are what we repeatedly do. Excellence, then, is not an act, but a habit.\"</blockquote>",
      "To read the ancients slowly is to be reminded that wisdom is rarely novel; it is almost always remembered."
    ]
  }
];

const feedView = document.getElementById("feed-view");
const readerView = document.getElementById("reader-view");
const essayListEl = document.getElementById("essay-list");
const filterTabs = document.querySelectorAll(".filter-tab");
const progressBar = document.getElementById("reading-progress");
const themeToggle = document.getElementById("theme-toggle");
const heroTitle = document.getElementById("hero-title");

const GOOGLE_CLIENT_ID = "YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com";
const ADMIN_EMAIL = "nihrantz@gmail.com";

let essaysData = JSON.parse(localStorage.getItem("nihrantz_essays")) || ESSAYS;
let isAdmin = sessionStorage.getItem("nihrantz_admin") === "true";
let currentCategory = "All";

function saveEssays() {
  localStorage.setItem("nihrantz_essays", JSON.stringify(essaysData));
}

function renderEssays(category = "All") {
  const filtered = category === "All"
    ? essaysData
    : essaysData.filter(e => e.category === category);

  const adminBarHtml = isAdmin ? `
    <div class="admin-bar">
      <span>Admin Mode Active</span>
      <button type="button" class="btn-primary" id="new-essay-btn">+ New Essay</button>
    </div>
  ` : "";

  essayListEl.innerHTML = adminBarHtml + filtered.map(essay => `
    <article class="essay-item" tabindex="0" data-open-essay="${essay.id}">
      <div class="essay-meta">
        <span class="category-label">${essay.category}</span>
        <span>•</span>
        <span>${essay.date}</span>
        <span>•</span>
        <span>${essay.readTime}</span>
      </div>
      <h3 class="essay-title">${essay.title}</h3>
      <p class="essay-excerpt">${essay.excerpt}</p>
      ${isAdmin ? `
        <div class="admin-item-actions">
          <button type="button" data-edit-essay="${essay.id}">Edit</button>
          <button type="button" data-delete-essay="${essay.id}">Delete</button>
        </div>
      ` : ""}
    </article>
  `).join("");

  if (isAdmin) {
    document.getElementById("new-essay-btn")?.addEventListener("click", () => openEditor());
    essayListEl.querySelectorAll("[data-edit-essay]").forEach(btn => {
      btn.addEventListener("click", e => {
        e.stopPropagation();
        openEditor(Number(btn.dataset.editEssay));
      });
    });
    essayListEl.querySelectorAll("[data-delete-essay]").forEach(btn => {
      btn.addEventListener("click", e => {
        e.stopPropagation();
        const id = Number(btn.dataset.deleteEssay);
        if (confirm("Delete this essay?")) {
          essaysData = essaysData.filter(item => item.id !== id);
          saveEssays();
          renderEssays(currentCategory);
        }
      });
    });
  }

  essayListEl.querySelectorAll("[data-open-essay]").forEach(el => {
    el.addEventListener("click", () => openEssay(Number(el.dataset.openEssay)));
    el.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openEssay(Number(el.dataset.openEssay));
      }
    });
  });
}

function openEssay(id) {
  const essay = essaysData.find(e => e.id === id);
  if (!essay) return;

  document.getElementById("reader-meta").innerHTML = `
    <span class="category-label">${essay.category}</span>
    <span>•</span>
    <span>${essay.date}</span>
    <span>•</span>
    <span>${essay.readTime}</span>
  `;
  document.getElementById("reader-title").textContent = essay.title;
  document.getElementById("reader-body").innerHTML = essay.body.map(p =>
    p.startsWith("<blockquote") ? p : `<p>${p}</p>`
  ).join("");

  feedView.classList.add("hidden");
  readerView.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "instant" });
  updateProgress();
}

function closeEssay() {
  readerView.classList.add("hidden");
  feedView.classList.remove("hidden");
  progressBar.style.width = "0%";
  window.scrollTo({ top: 0, behavior: "instant" });
}

function updateProgress() {
  if (readerView.classList.contains("hidden")) {
    progressBar.style.width = "0%";
    return;
  }
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
  progressBar.style.width = `${pct}%`;
}

// Category filter tabs
filterTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    filterTabs.forEach(t => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    currentCategory = tab.dataset.category;
    renderEssays(currentCategory);
  });
});

// Nav filter links
document.querySelectorAll(".nav-link[data-filter]").forEach(link => {
  link.addEventListener("click", () => {
    if (!readerView.classList.contains("hidden")) closeEssay();
    const targetCat = link.dataset.filter;
    const matchingTab = Array.from(filterTabs).find(t => t.dataset.category === targetCat);
    if (matchingTab) matchingTab.click();
  });
});

// Featured essay button
document.querySelectorAll("[data-open-essay]").forEach(btn => {
  btn.addEventListener("click", () => openEssay(Number(btn.dataset.openEssay)));
});

document.getElementById("back-to-feed").addEventListener("click", closeEssay);
document.getElementById("brand-home").addEventListener("click", () => {
  if (!readerView.classList.contains("hidden")) closeEssay();
});

// Toggle hero title between "Welcome, Readers" and "NIHRANTZ'S THOUGHT"
heroTitle.addEventListener("click", () => {
  heroTitle.textContent = heroTitle.textContent === "Welcome, Readers"
    ? "NIHRANTZ'S THOUGHT"
    : "Welcome, Readers";
});

// Dark/Light Sepia Toggle
themeToggle.addEventListener("click", () => {
  const html = document.documentElement;
  const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", next);
});

window.addEventListener("scroll", updateProgress);

// Admin Mode Controls
const adminModal = document.getElementById("admin-modal");
const adminForm = document.getElementById("admin-form");

function openEditor(id = null) {
  const essay = id ? essaysData.find(e => e.id === id) : null;
  document.getElementById("edit-id").value = essay ? essay.id : "";
  document.getElementById("edit-title").value = essay ? essay.title : "";
  document.getElementById("edit-category").value = essay ? essay.category : "Philosophy";
  document.getElementById("edit-readtime").value = essay ? essay.readTime : "5 min read";
  document.getElementById("edit-excerpt").value = essay ? essay.excerpt : "";
  document.getElementById("edit-body").value = essay ? essay.body.join("\n\n") : "";
  adminModal.classList.remove("hidden");
}

function parseJwt(token) {
  const base64Url = token.split(".")[1];
  const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
  return JSON.parse(decodeURIComponent(atob(base64).split("").map(c =>
    "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2)
  ).join("")));
}

function handleGoogleCredential(response) {
  const payload = parseJwt(response.credential);
  if (payload.email && payload.email.toLowerCase() === ADMIN_EMAIL) {
    isAdmin = true;
    sessionStorage.setItem("nihrantz_admin", "true");
    renderEssays(currentCategory);
  } else {
    alert(`Unauthorized account (${payload.email}). Admin access is restricted to ${ADMIN_EMAIL}.`);
  }
}

document.getElementById("admin-toggle").addEventListener("click", () => {
  if (isAdmin) {
    isAdmin = false;
    sessionStorage.removeItem("nihrantz_admin");
    renderEssays(currentCategory);
    return;
  }
  if (window.google?.accounts?.id && !GOOGLE_CLIENT_ID.startsWith("YOUR_GOOGLE_CLIENT_ID")) {
    google.accounts.id.initialize({
      client_id: GOOGLE_CLIENT_ID,
      callback: handleGoogleCredential
    });
    google.accounts.id.prompt();
  } else {
    alert("Google Sign-In is ready—paste your Google Cloud OAuth Client ID into GOOGLE_CLIENT_ID in app.js.");
  }
});

document.getElementById("admin-close").addEventListener("click", () => {
  adminModal.classList.add("hidden");
});

adminForm.addEventListener("submit", e => {
  e.preventDefault();
  const idVal = document.getElementById("edit-id").value;
  const newEssay = {
    id: idVal ? Number(idVal) : Date.now(),
    title: document.getElementById("edit-title").value.trim(),
    category: document.getElementById("edit-category").value,
    readTime: document.getElementById("edit-readtime").value.trim(),
    date: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
    excerpt: document.getElementById("edit-excerpt").value.trim(),
    body: document.getElementById("edit-body").value.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean)
  };
  if (idVal) {
    essaysData = essaysData.map(item => item.id === newEssay.id ? newEssay : item);
  } else {
    essaysData.unshift(newEssay);
  }
  saveEssays();
  adminModal.classList.add("hidden");
  renderEssays(currentCategory);
});

document.getElementById("admin-export").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(essaysData, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "essays.json";
  a.click();
  URL.revokeObjectURL(url);
});

renderEssays(currentCategory);
