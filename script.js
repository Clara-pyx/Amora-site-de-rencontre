const supabase = window.supabase.createClient(
  "https://oztbiazhqdgfxmzhdowf.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im96dGJpYXpocWRnZnhtemhkb3dmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc5NzUzNDAsImV4cCI6MjExMzU1MTM0MH0.dWj2saVCu7hqqqHwl_RvIyeeDILNJ0tio35eOgX-sYs"
);

const PROFILES = [
  {
    id: 1,
    name: "Léa",
    age: 27,
    city: "Bassar",
    bio: "Amoureuse des livres, du café et des longues balades.",
    orientation: "Hétérosexuelle",
    img: "https://images.pexels.com/photos/40175467/pexels-photo-40175467.jpeg?w=600",
    tags: ["Lecture", "Voyages", "Café"],
    verified: true,
  },
  {
    id: 2,
    name: "Camille",
    age: 31,
    city: "Lomé",
    bio: "Photographe le week-end, développeuse la semaine. Toujours partante pour une expo.",
    orientation: "Bisexuelle",
    img: "https://images.pexels.com/photos/3290238/pexels-photo-3290238.jpeg",
    tags: ["Photo", "Art", "Geek"],
    verified: true,
  },
  {
    id: 3,
    name: "Sofia",
    age: 25,
    city: "Aneho",
    bio: "Danseuse, gourmande et curieuse du monde. Cherche quelqu'un pour partager des rires.",
    orientation: "Hétérosexuelle",
    img: "https://images.pexels.com/photos/34249457/pexels-photo-34249457.jpeg?w=600",
    tags: ["Danse", "Cuisine", "Plage"],
    verified: true,
  },
  {
    id: 4,
    name: "Thomas",
    age: 29,
    city: "Djarkpenga",
    bio: "Passionné de musique et de randonnées à Kpalimé.",
    orientation: "Homosexuelle",
    img: "https://images.pexels.com/photos/29292085/pexels-photo-29292085.jpeg?w=600",
    tags: ["Vin", "Musique", "Montagne"],
    verified: true,
  },
  {
    id: 5,
    name: "Inès",
    age: 28,
    city: "Djarpkenga",
    bio: "Architecte d'intérieur, fan d'illustration. Déteste les rendez-vous ennuyeux.",
    orientation: "Hétérosexuelle",
    img: "https://images.pexels.com/photos/14473460/pexels-photo-14473460.png",
    tags: ["Design", "Illustration"],
    verified: true,
  },
  {
    id: 6,
    name: "Nora",
    age: 26,
    city: "Lomé",
    bio: "Professeure des écoles, amoureuse des chats, du cinéma et des voyages improvisés.",
    orientation: "Bisexuelle",
    img: "https://images.pexels.com/photos/37337008/pexels-photo-37337008.jpeg?w=600",
    tags: ["Cinéma", "Chats", "Voyage"],
    verified: true,
  },
  {
    id: 7,
    name: "Julien",
    age: 33,
    city: "Siou",
    bio: "Chef cuisinier, passionné de jazz et de longues discussions jusqu'à l'aube.",
    orientation: "Hétérosexuelle",
    img: "https://images.pexels.com/photos/32519369/pexels-photo-32519369.jpeg",
    tags: ["Cuisine", "Jazz", "Voyage"],
    verified: true,
  },
  {
    id: 8,
    name: "Amélie",
    age: 30,
    city: "Niamtougou",
    bio: "Journaliste indépendante, toujours à la recherche de la prochaine bonne histoire.",
    orientation: "Hétérosexuelle",
    img: "https://images.pexels.com/photos/40624573/pexels-photo-40624573.jpeg",
    tags: ["Écriture", "Voyage", "Vinyle"],
    verified: true,
  },
];

const state = {
  visibleCount: 8,
  liked: new Set(),
  currentUser: null,
};

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

function showToast(msg, type = "info") {
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.textContent = msg;
  document.body.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add("show"));
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 400);
  }, 3200);
}

function renderProfiles() {
  const grid = $("#profileGrid");
  if (!grid) return;

  const profiles = PROFILES.slice(0, state.visibleCount);

  grid.innerHTML = profiles
    .map(
      (p) => `
      <article class="profile-card reveal" data-id="${p.id}">
        <div class="profile-img-wrap">
          <img src="${p.img}" alt="Photo de ${p.name}" loading="lazy" />
          ${p.verified ? '<span class="profile-badge" title="Profil vérifié">✕</span>' : ""}
          <button class="profile-like ${state.liked.has(p.id) ? "liked" : ""}" 
                  data-like="${p.id}" aria-label="Aimer ${p.name}">
            ♥
          </button>
        </div>
        <div class="profile-body">
          <h3>${p.name} <span>${p.age}</span></h3>
          <p class="profile-city">📍 ${p.city}</p>
          <p class="profile-bio">${p.bio}</p>
          <div class="profile-tags">
            ${p.tags.map((t) => `<span>${t}</span>`).join("")}
          </div>
        </div>
      </article>
    `
    )
    .join("");

  const count = $("#profileCount");
  if (count) {
    count.textContent = `${profiles.length} profil${profiles.length > 1 ? "s" : ""} sur ${PROFILES.length}`;
  }

  const loadMore = $("#loadMore");
  if (loadMore) {
    loadMore.style.display = state.visibleCount >= PROFILES.length ? "none" : "inline-flex";
  }

  grid.querySelectorAll("[data-like]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = Number(btn.dataset.like);
      if (state.liked.has(id)) {
        state.liked.delete(id);
        btn.classList.remove("liked");
        showToast("Retiré de vos favoris", "info");
      } else {
        state.liked.add(id);
        btn.classList.add("liked");
        showToast("Ajouté à vos favoris 💗", "success");
      }
      persistLikes();
    });
  });

  grid.querySelectorAll(".profile-card").forEach((card) => {
    card.addEventListener("click", () => {
      const id = Number(card.dataset.id);
      openProfileModal(PROFILES.find((p) => p.id === id));
    });
  });

  observeReveal();

  if (typeof updateScrollButtons === "function") updateScrollButtons();
}

function openProfileModal(profile) {
  if (!profile) return;

  const modal = document.createElement("div");
  modal.className = "modal-overlay";
  modal.innerHTML = `
    <div class="modal" role="dialog" aria-modal="true">
      <button class="modal-close" aria-label="Fermer">✕</button>
      <div class="modal-img">
        <img src="${profile.img}" alt="Photo de ${profile.name}" />
      </div>
      <div class="modal-body">
        <h2>${profile.name} <span>${profile.age}</span> ${profile.verified ? "✕" : ""}</h2>
        <p class="modal-city">📍 ${profile.city}</p>
        <p class="modal-bio">${profile.bio}</p>
        <div class="profile-tags">
          ${profile.tags.map((t) => `<span>${t}</span>`).join("")}
        </div>
        <div class="modal-actions">
          <button class="btn btn-primary" data-action="like">💗 Envoyer un like</button>
          <button class="btn btn-outline" data-action="message">✉ Envoyer un message</button>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(modal);
  document.body.classList.add("modal-open");
  requestAnimationFrame(() => modal.classList.add("show"));

  const close = () => {
    modal.classList.remove("show");
    document.body.classList.remove("modal-open");
    setTimeout(() => modal.remove(), 300);
  };

  modal.querySelector(".modal-close").addEventListener("click", close);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) close();
  });
  document.addEventListener("keydown", function esc(e) {
    if (e.key === "Escape") {
      close();
      document.removeEventListener("keydown", esc);
    }
  });

  modal.querySelector('[data-action="like"]').addEventListener("click", () => {
    state.liked.add(profile.id);
    persistLikes();
    renderProfiles();
    showToast(`Like envoyé à ${profile.name} 💗`, "success");
    close();
  });

  modal.querySelector('[data-action="message"]').addEventListener("click", () => {
    if (!state.currentUser) {
      close();
      openAuthModal("login");
      showToast("Connectez-vous pour envoyer un message", "info");
    } else {
      showToast(`Message à ${profile.name} — bientôt disponible !`, "info");
    }
  });
}

function openAuthModal(mode = "login") {
  const existing = document.querySelector(".modal-overlay");
  if (existing) existing.remove();

  const modal = document.createElement("div");
  modal.className = "modal-overlay";
  modal.innerHTML = `
    <div class="modal auth-modal" role="dialog" aria-modal="true">
      <button class="modal-close" aria-label="Fermer">✕</button>
      <div class="auth-tabs">
        <button class="auth-tab ${mode === "login" ? "active" : ""}" data-mode="login">Se connecter</button>
        <button class="auth-tab ${mode === "signup" ? "active" : ""}" data-mode="signup">Créer un compte</button>
      </div>
      <form class="auth-form" id="authForm">
        <h2 class="auth-title">${mode === "login" ? "Bon retour parmi nous 💗" : "Bienvenue sur Amora ✨"}</h2>
        ${
          mode === "signup"
            ? `<input name="name" type="text" placeholder="Votre prénom" required />`
            : ""
        }
        <input name="email" type="email" placeholder="Votre email" required />
        <input name="password" type="password" placeholder="Mot de passe" required minlength="6" />
        ${
          mode === "signup"
            ? `<input name="confirm" type="password" placeholder="Confirmer le mot de passe" required minlength="6" />`
            : ""
        }
        <button type="submit" class="btn btn-primary">${mode === "login" ? "Se connecter" : "Créer mon compte"}</button>
        <p class="auth-switch">
          ${
            mode === "login"
              ? 'Pas encore de compte ? <a href="#" data-switch="signup">Inscrivez-vous</a>'
              : 'Déjà membre ? <a href="#" data-switch="login">Connectez-vous</a>'
          }
        </p>
      </form>
    </div>
  `;

  document.body.appendChild(modal);
  document.body.classList.add("modal-open");
  requestAnimationFrame(() => modal.classList.add("show"));

  const close = () => {
    modal.classList.remove("show");
    document.body.classList.remove("modal-open");
    setTimeout(() => modal.remove(), 300);
  };

  modal.querySelector(".modal-close").addEventListener("click", close);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) close();
  });

  modal.querySelectorAll("[data-mode]").forEach((tab) => {
    tab.addEventListener("click", (e) => {
      e.preventDefault();
      const m = tab.dataset.mode;
      close();
      setTimeout(() => openAuthModal(m), 50);
    });
  });
  modal.querySelectorAll("[data-switch]").forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      const m = a.dataset.switch;
      close();
      setTimeout(() => openAuthModal(m), 50);
    });
  });

  modal.querySelector("#authForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(e.target);

    if (mode === "signup" && data.get("password") !== data.get("confirm")) {
      showToast("Les mots de passe ne correspondent pas", "error");
      return;
    }

    const user = {
      name: data.get("name") || data.get("email").split("@")[0],
      email: data.get("email"),
    };

    localStorage.setItem("amora_user", JSON.stringify(user));
    state.currentUser = user;

    showToast(
      mode === "login" ? `Ravi de vous revoir, ${user.name} 💗` : `Compte créé, bienvenue ${user.name} ✨`,
      "success"
    );
    close();
    updateAuthUI();
  });
}

function updateAuthUI() {
  const loginBtn = $("#login");
  const signupBtn = $("#signup");
  if (!loginBtn || !signupBtn) return;

  if (state.currentUser) {
    loginBtn.textContent = `👋 ${state.currentUser.name}`;
    signupBtn.textContent = "Se déconnecter";
    signupBtn.onclick = () => {
      state.currentUser = null;
      localStorage.removeItem("amora_user");
      updateAuthUI();
      showToast("Vous êtes déconnecté(e)", "info");
    };
    loginBtn.onclick = () => openAuthModal("login");
  } else {
    loginBtn.textContent = "Se connecter";
    signupBtn.innerHTML = "Créer un compte <span>💗</span>";
    loginBtn.onclick = () => openAuthModal("login");
    signupBtn.onclick = () => openAuthModal("signup");
  }
}

function persistLikes() {
  localStorage.setItem("amora_likes", JSON.stringify([...state.liked]));
}

function loadLikes() {
  try {
    const raw = localStorage.getItem("amora_likes");
    if (raw) state.liked = new Set(JSON.parse(raw));
  } catch (_) {}
  try {
    const u = localStorage.getItem("amora_user");
    if (u) state.currentUser = JSON.parse(u);
  } catch (_) {}
}

function observeReveal() {
  const els = document.querySelectorAll(".reveal:not(.revealed)");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("revealed"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  els.forEach((el) => io.observe(el));
}

function initMenu() {
  const toggle = $(".menu-toggle");
  const nav = $(".nav-links");
  const actions = $(".nav-actions");
  if (!toggle) return;

  toggle.addEventListener("click", () => {
    nav?.classList.toggle("open");
    actions?.classList.toggle("open");
  });

  $$(".nav-links a").forEach((a) =>
    a.addEventListener("click", () => {
      nav?.classList.remove("open");
      actions?.classList.remove("open");
    })
  );
}

function initScrollNavbar() {
  const topbar = $(".topbar");
  if (!topbar) return;
  const onScroll = () => {
    if (window.scrollY > 40) topbar.classList.add("scrolled");
    else topbar.classList.remove("scrolled");
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

document.addEventListener("DOMContentLoaded", () => {
  console.log("Supabase branché :", supabase);
  loadLikes();
  renderProfiles();
  updateAuthUI();
  initMenu();
  initScrollNavbar();
  observeReveal();
  initProfileScroller();
  initBackToHome();

  $("#heroDiscover")?.addEventListener("click", () => {
    document.querySelector("#discover")?.scrollIntoView({ behavior: "smooth" });
  });

  $("#loadMore")?.addEventListener("click", () => {
    state.visibleCount = Math.min(state.visibleCount + 4, PROFILES.length);
    renderProfiles();
    if (state.visibleCount >= PROFILES.length) {
      showToast("Vous avez vu tous les profils pour l'instant 💗", "info");
    }
  });
});

let updateScrollButtons = null;

function initProfileScroller() {
  const grid = $("#profileGrid");
  const prev = $("#scrollPrev");
  const next = $("#scrollNext");
  if (!grid || !prev || !next) return;

  const step = () => {
    const card = grid.querySelector(".profile-card");
    if (!card) return 300;
    const gap = parseInt(getComputedStyle(grid).gap) || 24;
    return card.offsetWidth + gap;
  };

  prev.onclick = () => grid.scrollBy({ left: -step(), behavior: "smooth" });
  next.onclick = () => grid.scrollBy({ left: step(), behavior: "smooth" });

  updateScrollButtons = () => {
    const maxScroll = grid.scrollWidth - grid.clientWidth;
    prev.disabled = grid.scrollLeft <= 2;
    next.disabled = grid.scrollLeft >= maxScroll - 2;
  };

  grid.onscroll = updateScrollButtons;
  window.onresize = updateScrollButtons;
  updateScrollButtons();
}

function initBackToHome() {
  const btn = $("#backToHome");
  const discover = $("#discover");
  const story = $("#story");
  if (!btn || !discover) return;

  const checkVisibility = () => {
    const rectD = discover.getBoundingClientRect();
    const scrollY = window.scrollY;

    const discoverTop = rectD.top + scrollY - window.innerHeight * 0.35;

    let storyBottom;
    if (story) {
      const rectS = story.getBoundingClientRect();
      storyBottom = rectS.bottom + scrollY - window.innerHeight * 0.5;
    } else {
      storyBottom = rectD.bottom + scrollY;
    }

    const shouldShow = scrollY >= discoverTop && scrollY <= storyBottom;
    btn.classList.toggle("visible", shouldShow);
  };

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("scroll", checkVisibility, { passive: true });
  window.addEventListener("resize", checkVisibility);
  checkVisibility();
}