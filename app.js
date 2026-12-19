const ESSAYS = [
  {
    id: 1,
    lang: "en",
    category: "Philosophy",
    tags: ["Stoicism", "Attention", "Marcus Aurelius"],
    title: "On the Inner Citadel: Stillness in an Age of Perpetual Noise",
    date: "December 15, 2026",
    excerpt: "Marcus Aurelius wrote his Meditations not for an audience, but as a private fortress against the chaos of empire.",
    body: [
      "Every morning, before the city wakes, there is a brief interval in which the mind belongs entirely to itself. In the ancient world, the Stoics called this returning to the inner citadel<sup><a href='#fn-1' class='fn-ref'>[1]</a></sup>—a deliberate retreat into reason before engaging with the demands of public life.",
      "<h2>The Architecture of Attention</h2>",
      "Modernity, by contrast, treats attention as a public utility to be mined. We are invited to react before we have reflected, to speak before we have listened, and to mistake velocity for clarity.",
      "<blockquote>\"You have power over your mind—not outside events. Realize this, and you will find strength.\" — Marcus Aurelius</blockquote>",
      "<h2>Practicing Quiet Sovereignty</h2>",
      "To rebuild the inner citadel does not require withdrawing from society. Rather, it asks that we bring a measure of stillness into our engagements—choosing depth over volume, and principle over impulse."
    ],
    footnotes: [
      "Marcus Aurelius, Meditations, Book IV.3: 'Nowhere can man find a quieter or more untroubled retreat than in his own soul.'"
    ]
  },
  {
    id: 2,
    lang: "en",
    category: "Society & Culture",
    tags: ["Agora", "Civic Life", "Writing"],
    title: "The Return of the Agora: Why Small Digital Spaces Matter",
    date: "December 8, 2026",
    excerpt: "When public discourse is optimized for outrage, the quiet personal essay becomes a radical act of civic hospitality.",
    body: [
      "In classical Athens, the Agora was neither a sterile lecture hall nor a shouting match; it was a shared square where citizens met to test ideas in conversation<sup><a href='#fn-1' class='fn-ref'>[1]</a></sup>.",
      "<h2>Beyond the Algorithm</h2>",
      "Independent blogs and personal journals are the closest modern equivalent to that square. They are unhurried, accountable to a single voice, and free from the algorithmic incentives that reward division.",
      "<blockquote>\"I cannot teach anybody anything. I can only make them think.\" — Socrates</blockquote>",
      "When we write slowly and read attentively, we restore a measure of dignity to public thought."
    ],
    footnotes: [
      "The Athenian Agora served as the center of athletic, artistic, spiritual, and political life in the city."
    ]
  },
  {
    id: 3,
    lang: "en",
    category: "Literature",
    tags: ["Aristotle", "Eudaimonia", "Craft"],
    title: "Reading Slowly with Aristotle: On Eudaimonia and Craft",
    date: "November 29, 2026",
    excerpt: "Human flourishing is not a fleeting mood—it is an active practice shaped by habit, friendship, and patient excellence.",
    body: [
      "Aristotle begins the Nicomachean Ethics with a simple observation: every craft and every inquiry aims at some good. Yet we often confuse the tools of living with the art of living itself.",
      "<h2>Habit as Character</h2>",
      "Eudaimonia—often translated as flourishing—is not something stumbled upon by accident. It is cultivated daily through deliberate habit, intellectual honesty, and the company of good friends<sup><a href='#fn-1' class='fn-ref'>[1]</a></sup>.",
      "<blockquote>\"We are what we repeatedly do. Excellence, then, is not an act, but a habit.\"</blockquote>",
      "To read the ancients slowly is to be reminded that wisdom is rarely novel; it is almost always remembered."
    ],
    footnotes: [
      "Aristotle, Nicomachean Ethics, Book I & II."
    ]
  },
  {
    id: 4,
    lang: "km",
    category: "Reflections",
    tags: ["សតិ", "ទស្សនវិជ្ជា", "Khmer"],
    title: "សិល្បៈនៃភាពស្ងប់ស្ងាត់៖ ការវិលត្រឡប់មករកខ្លួនឯង",
    date: "December 2, 2026",
    excerpt: "ក្នុងពិភពលោកដែលពោរពេញដោយសំឡេងរំខាន ភាពស្ងប់ស្ងាត់គឺជាកម្លាំងខាងក្នុងដ៏សំខាន់បំផុត។",
    body: [
      "រាល់ព្រឹកព្រលឹម មុនពេលទីក្រុងភ្ញាក់ពីដំណេក មានពេលវេលាដ៏ខ្លីមួយដែលចិត្តរបស់យើងជាកម្មសិទ្ធិរបស់ខ្លួនឯងទាំងស្រុង។ ទស្សនវិទូក្រិកបុរាណបានហៅស្ថានភាពនេះថា ការវិលត្រឡប់ទៅកាន់បន្ទាយខាងក្នុង<sup><a href='#fn-1' class='fn-ref'>[1]</a></sup>។",
      "<h2>ការស្តាប់សំឡេងខាងក្នុង</h2>",
      "ការអានយឺតៗ និងការសរសេរដោយយកចិត្តទុកដាក់ ជួយឱ្យយើងយល់ពីតម្លៃពិតនៃជីវិត និងការគិតពិចារណាដោយឯករាជ្យ។"
    ],
    footnotes: [
      "ទស្សនវិជ្ជាស្តូអ៊ីក (Stoicism) បង្រៀនឱ្យមនុស្សគ្រប់គ្រងចិត្តគំនិតរបស់ខ្លួនឯង។"
    ]
  }
];

const ADMIN_EMAIL = "nihrantz@gmail.com";
const THEMES = ["parchment", "sepia", "dark"];
let essaysData = JSON.parse(localStorage.getItem("nihrantz_essays")) || ESSAYS;
let bookmarks = JSON.parse(localStorage.getItem("nihrantz_bookmarks") || "[]");
let isAdmin = localStorage.getItem("nihrantz_admin") === "true";
let currentCategory = "All";
let currentLang = "All";
let searchQuery = "";
let activeEssayId = null;

// Theme & Font Size Init
const savedTheme = localStorage.getItem("nihrantz_theme") || "parchment";
document.documentElement.setAttribute("data-theme", savedTheme);
const savedFontSize = localStorage.getItem("nihrantz_fontsize") || "md";
applyFontSize(savedFontSize);

function calcStats(bodyArr) {
  const text = bodyArr.join(" ").replace(/<[^>]+>/g, " ").trim();
  const words = text ? text.split(/\s+/).length : 0;
  const mins = Math.max(1, Math.ceil(words / 200));
  return { words, mins };
}

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.remove("hidden");
  setTimeout(() => t.classList.add("hidden"), 2200);
}

function updateBookmarkBadge() {
  document.getElementById("bookmark-count").textContent = bookmarks.length;
}

function toggleBookmark(id, e) {
  if (e) e.stopPropagation();
  bookmarks = bookmarks.includes(id) ? bookmarks.filter(b => b !== id) : [...bookmarks, id];
  localStorage.setItem("nihrantz_bookmarks", JSON.stringify(bookmarks));
  updateBookmarkBadge();
  renderEssays();
  if (activeEssayId === id) {
    document.getElementById("reader-bookmark-btn").textContent = bookmarks.includes(id) ? "♥" : "♡";
  }
}

function renderEssays() {
  const q = searchQuery.toLowerCase();
  const filtered = essaysData.filter(e => {
    const matchCat = currentCategory === "All" || e.category === currentCategory;
    const matchLang = currentLang === "All" || e.lang === currentLang;
    const matchQ = !q || e.title.toLowerCase().includes(q) || e.excerpt.toLowerCase().includes(q) ||
      e.body.join(" ").toLowerCase().includes(q) || (e.tags || []).some(t => t.toLowerCase().includes(q));
    return matchCat && matchLang && matchQ;
  });

  const adminBarHtml = isAdmin ? `
    <div class="admin-bar">
      <span>Admin Mode (${ADMIN_EMAIL})</span>
      <div style="display:flex;gap:10px;">
        <a href="writer.html" class="btn-secondary" style="text-decoration:none;">Writing Studio</a>
        <button type="button" class="btn-primary" id="new-essay-btn">+ Quick Essay</button>
      </div>
    </div>
  ` : "";

  const listEl = document.getElementById("essay-list");
  listEl.innerHTML = adminBarHtml + (filtered.length ? filtered.map(essay => {
    const { words, mins } = calcStats(essay.body);
    const saved = bookmarks.includes(essay.id);
    return `
      <article class="essay-item" tabindex="0" data-open-essay="${essay.id}">
        <div class="essay-top-row">
          <div class="essay-meta">
            <span class="category-label">${essay.category}</span>
            <span>•</span><span>${essay.date}</span>
            <span>•</span><span>${words} words · ${mins} min read</span>
          </div>
          <button type="button" class="icon-btn" data-bookmark="${essay.id}" title="Save to Reading List">${saved ? "♥" : "♡"}</button>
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
    `;
  }).join("") : `<p style="padding:32px 0;color:var(--ink-secondary);">No essays match your filter.</p>`);

  listEl.querySelectorAll("[data-bookmark]").forEach(btn => {
    btn.addEventListener("click", e => toggleBookmark(Number(btn.dataset.bookmark), e));
  });
  listEl.querySelectorAll("[data-open-essay]").forEach(el => {
    el.addEventListener("click", () => openEssay(Number(el.dataset.openEssay)));
  });
  if (isAdmin) {
    document.getElementById("new-essay-btn")?.addEventListener("click", () => {
      window.location.href = "writer.html";
    });
    listEl.querySelectorAll("[data-edit-essay]").forEach(btn => {
      btn.addEventListener("click", e => {
        e.stopPropagation();
        window.location.href = `writer.html?edit=${btn.dataset.editEssay}`;
      });
    });
    listEl.querySelectorAll("[data-delete-essay]").forEach(btn => {
      btn.addEventListener("click", e => {
        e.stopPropagation();
        if (confirm("Delete this essay?")) {
          essaysData = essaysData.filter(x => x.id !== Number(btn.dataset.deleteEssay));
          localStorage.setItem("nihrantz_essays", JSON.stringify(essaysData));
          renderEssays();
        }
      });
    });
  }
}

function openEssay(id) {
  const essay = essaysData.find(e => e.id === id);
  if (!essay) return;
  activeEssayId = id;
  const { words, mins } = calcStats(essay.body);

  document.getElementById("reader-meta").innerHTML = `
    <span class="category-label">${essay.category}</span><span>•</span>
    <span>${essay.date}</span><span>•</span>
    <span>${words} words · ${mins} min read</span>
  `;
  document.getElementById("reader-title").textContent = essay.title;
  document.getElementById("reader-bookmark-btn").textContent = bookmarks.includes(id) ? "♥" : "♡";

  const bodyEl = document.getElementById("reader-body");
  bodyEl.innerHTML = essay.body.map(p => (p.startsWith("<h") || p.startsWith("<blockquote")) ? p : `<p>${p}</p>`).join("");

  // Auto-generated Table of Contents
  const headings = bodyEl.querySelectorAll("h2, h3");
  const tocBox = document.getElementById("toc-box");
  const tocList = document.getElementById("toc-list");
  if (headings.length) {
    tocList.innerHTML = "";
    headings.forEach((h, i) => {
      h.id = `sec-${i}`;
      tocList.innerHTML += `<li><a href="#sec-${i}">${h.textContent}</a></li>`;
    });
    tocBox.classList.remove("hidden");
  } else {
    tocBox.classList.add("hidden");
  }

  // Footnotes
  const fnSec = document.getElementById("footnotes-section");
  const fnList = document.getElementById("footnotes-list");
  if (essay.footnotes?.length) {
    fnList.innerHTML = essay.footnotes.map((fn, i) => `<li id="fn-${i + 1}">${fn}</li>`).join("");
    fnSec.classList.remove("hidden");
  } else {
    fnSec.classList.add("hidden");
  }

  // Share Links
  const url = encodeURIComponent(window.location.href);
  const txt = encodeURIComponent(essay.title);
  document.getElementById("share-telegram").href = `https://t.me/share/url?url=${url}&text=${txt}`;
  document.getElementById("share-facebook").href = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
  document.getElementById("share-x").href = `https://twitter.com/intent/tweet?text=${txt}&url=${url}`;

  // Related Essays (2 matching category or tags)
  const related = essaysData.filter(e => e.id !== id && (e.category === essay.category || e.lang === essay.lang)).slice(0, 2);
  document.getElementById("related-list").innerHTML = related.map(r => `
    <div class="related-card" data-rel="${r.id}">
      <span class="category-label">${r.category}</span>
      <h4>${r.title}</h4>
    </div>
  `).join("");
  document.querySelectorAll("[data-rel]").forEach(c => c.addEventListener("click", () => openEssay(Number(c.dataset.rel))));

  document.getElementById("feed-view").classList.add("hidden");
  document.getElementById("reader-view").classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "instant" });
}

function closeEssay() {
  activeEssayId = null;
  document.getElementById("reader-view").classList.add("hidden");
  document.getElementById("feed-view").classList.remove("hidden");
  document.getElementById("reading-progress").style.width = "0%";
  window.scrollTo({ top: 0, behavior: "instant" });
}

function applyFontSize(size) {
  const map = { sm: "0.96rem", md: "1.08rem", lg: "1.22rem" };
  document.documentElement.style.setProperty("--reader-size", map[size] || "1.08rem");
  localStorage.setItem("nihrantz_fontsize", size);
  document.querySelectorAll(".font-btn").forEach(b => b.classList.toggle("active", b.dataset.size === size));
}

// Event Listeners
document.getElementById("theme-toggle").addEventListener("click", () => {
  const cur = document.documentElement.getAttribute("data-theme");
  const next = THEMES[(THEMES.indexOf(cur) + 1) % THEMES.length];
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("nihrantz_theme", next);
  showToast(`Theme: ${next.charAt(0).toUpperCase() + next.slice(1)}`);
});

document.getElementById("search-trigger").addEventListener("click", () => {
  const wrap = document.getElementById("search-bar-wrap");
  wrap.classList.toggle("hidden");
  if (!wrap.classList.contains("hidden")) document.getElementById("live-search").focus();
});

document.getElementById("live-search").addEventListener("input", e => {
  searchQuery = e.target.value;
  renderEssays();
});

document.getElementById("random-essay-btn").addEventListener("click", () => {
  const pick = essaysData[Math.floor(Math.random() * essaysData.length)];
  if (pick) openEssay(pick.id);
});

document.querySelectorAll(".filter-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".filter-tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    currentCategory = tab.dataset.category;
    renderEssays();
  });
});

document.querySelectorAll(".lang-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".lang-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentLang = btn.dataset.lang;
    renderEssays();
  });
});

document.querySelectorAll(".font-btn").forEach(b => b.addEventListener("click", () => applyFontSize(b.dataset.size)));
document.getElementById("back-to-feed").addEventListener("click", closeEssay);
document.getElementById("brand-home").addEventListener("click", closeEssay);
document.getElementById("print-btn").addEventListener("click", () => window.print());
document.getElementById("reader-bookmark-btn").addEventListener("click", () => activeEssayId && toggleBookmark(activeEssayId));
document.getElementById("copy-link-btn").addEventListener("click", () => {
  navigator.clipboard?.writeText(window.location.href);
  showToast("Link copied to clipboard");
});

// Reading List Drawer
document.getElementById("open-reading-list").addEventListener("click", () => {
  const saved = essaysData.filter(e => bookmarks.includes(e.id));
  document.getElementById("drawer-list").innerHTML = saved.length
    ? saved.map(s => `
      <div class="drawer-item">
        <span class="drawer-item-title" data-dopen="${s.id}">${s.title}</span>
        <button type="button" class="back-btn" data-drem="${s.id}">Remove</button>
      </div>
    `).join("")
    : `<p style="color:var(--ink-secondary);">No saved essays yet.</p>`;
  document.querySelectorAll("[data-dopen]").forEach(el => el.addEventListener("click", () => {
    document.getElementById("reading-drawer").classList.add("hidden");
    openEssay(Number(el.dataset.dopen));
  }));
  document.querySelectorAll("[data-drem]").forEach(el => el.addEventListener("click", () => {
    toggleBookmark(Number(el.dataset.drem));
    document.getElementById("open-reading-list").click();
  }));
  document.getElementById("reading-drawer").classList.remove("hidden");
});
document.getElementById("close-drawer").addEventListener("click", () => document.getElementById("reading-drawer").classList.add("hidden"));

// One-Click Quote Copy
const quoteTip = document.getElementById("quote-tooltip");
document.addEventListener("mouseup", () => {
  if (document.getElementById("reader-view").classList.contains("hidden")) return;
  const sel = window.getSelection().toString().trim();
  if (sel.length > 10) {
    const rect = window.getSelection().getRangeAt(0).getBoundingClientRect();
    quoteTip.style.top = `${Math.max(10, rect.top - 38)}px`;
    quoteTip.style.left = `${rect.left}px`;
    quoteTip.classList.remove("hidden");
  } else {
    quoteTip.classList.add("hidden");
  }
});
quoteTip.addEventListener("click", () => {
  const sel = window.getSelection().toString().trim();
  if (sel) {
    navigator.clipboard?.writeText(`"${sel}" — Nihrantz (@nihrantz)`);
    showToast("Quote copied with attribution");
  }
  quoteTip.classList.add("hidden");
});

// Newsletter
document.getElementById("newsletter-form").addEventListener("submit", e => {
  e.preventDefault();
  const email = document.getElementById("newsletter-email").value.trim();
  const msg = document.getElementById("newsletter-msg");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    msg.textContent = "Please enter a valid email address.";
    return;
  }
  msg.textContent = "Thank you for subscribing to Letters from the Agora.";
  e.target.reset();
});

// Reading Progress
window.addEventListener("scroll", () => {
  if (document.getElementById("reader-view").classList.contains("hidden")) return;
  const docH = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docH > 0 ? Math.min(100, (window.scrollY / docH) * 100) : 0;
  document.getElementById("reading-progress").style.width = `${pct}%`;
});

// Admin Mode
const adminModal = document.getElementById("admin-modal");
function openEditor(id = null) {
  const essay = id ? essaysData.find(e => e.id === id) : null;
  document.getElementById("edit-id").value = essay ? essay.id : "";
  document.getElementById("edit-title").value = essay ? essay.title : "";
  document.getElementById("edit-category").value = essay ? essay.category : "Philosophy";
  document.getElementById("edit-lang").value = essay ? essay.lang : "en";
  document.getElementById("edit-excerpt").value = essay ? essay.excerpt : "";
  document.getElementById("edit-body").value = essay ? essay.body.join("\n\n") : "";
  adminModal.classList.remove("hidden");
}
document.getElementById("admin-toggle").addEventListener("click", () => {
  if (isAdmin) {
    isAdmin = false;
    localStorage.removeItem("nihrantz_admin");
    renderEssays();
    return;
  }
  const email = prompt("Enter Admin Email:");
  if (!email || email.trim().toLowerCase() !== ADMIN_EMAIL) return alert("Unauthorized email.");
  const pass = prompt("Enter Admin Passphrase:");
  if (pass === "nihrantz2026") {
    isAdmin = true;
    localStorage.setItem("nihrantz_admin", "true");
    renderEssays();
  } else if (pass !== null) alert("Incorrect passphrase.");
});
document.getElementById("admin-close").addEventListener("click", () => adminModal.classList.add("hidden"));
document.getElementById("admin-form").addEventListener("submit", e => {
  e.preventDefault();
  const idVal = document.getElementById("edit-id").value;
  const item = {
    id: idVal ? Number(idVal) : Date.now(),
    title: document.getElementById("edit-title").value.trim(),
    category: document.getElementById("edit-category").value,
    lang: document.getElementById("edit-lang").value,
    date: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
    excerpt: document.getElementById("edit-excerpt").value.trim(),
    body: document.getElementById("edit-body").value.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean)
  };
  essaysData = idVal ? essaysData.map(x => x.id === item.id ? item : x) : [item, ...essaysData];
  localStorage.setItem("nihrantz_essays", JSON.stringify(essaysData));
  adminModal.classList.add("hidden");
  renderEssays();
});
document.getElementById("admin-export").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(essaysData, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "essays.json";
  a.click();
});

updateBookmarkBadge();
renderEssays();
