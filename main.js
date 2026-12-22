(() => {
  "use strict";
  const P = window.PROFILE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------------- Render content ---------------- */
  const fullName = `${P.firstName} ${P.lastName}`;
  document.title = `${fullName} — Personal Website`;
  $("#navInitials").textContent = P.initials;
  $("#orbInitials").textContent = P.initials;
  const setPhoto = (img, src) => {
    if (!src) { img.remove(); return; }
    img.alt = `Portrait of ${P.firstName} ${P.lastName}`;
    img.onerror = () => img.remove();
    img.onload = () => img.classList.add("loaded");
    img.src = src;
  };
  setPhoto($("#orbPhoto"), P.photo);
  setPhoto($("#contactPhoto"), P.photoSmall || P.photo);
  $("#availability").textContent = P.availability;
  $("#tagline").textContent = P.tagline;
  $("#headline").textContent = P.headline;
  $("#location").textContent = P.location;
  $("#footerName").textContent = fullName;
  $("#year").textContent = new Date().getFullYear();

  // Split name into animated characters
  const splitChars = (el, text, delay0) => {
    el.innerHTML = [...text].map((c, i) =>
      `<span class="char" style="animation-delay:${(delay0 + i * 0.04).toFixed(2)}s">${c === " " ? "&nbsp;" : esc(c)}</span>`).join("");
  };
  splitChars($("#firstName"), P.firstName, 0.1);
  const ln = $("#lastName");
  ln.textContent = P.lastName;
  ln.style.animationDelay = `${(0.25 + P.firstName.length * 0.04).toFixed(2)}s`;

  // Marquee
  const marqueeWords = [...new Set(P.skills.flatMap(s => s.items))].slice(0, 14);
  const mHTML = marqueeWords.map(w => `<span>${esc(w)}</span><i>✦</i>`).join("");
  $("#marquee").innerHTML = mHTML + mHTML;

  // About + stats
  $("#aboutText").innerHTML = P.about.map(p => `<p>${esc(p)}</p>`).join("");
  $("#aboutText").classList.add("spot", "glow-border");
  $("#stats").innerHTML = P.stats.map(s => `
    <div class="card stat spot glow-border reveal">
      <div class="stat-value" data-count="${Number(s.value)}" data-suffix="${esc(s.suffix || "")}">0</div>
      <div class="stat-label">${esc(s.label)}</div>
    </div>`).join("");

  // Experience timeline
  $("#timeline").insertAdjacentHTML("beforeend", P.experience.map(e => `
    <div class="tl-item reveal">
      <span class="tl-dot"></span>
      <article class="card tl-card spot glow-border">
        <div class="tl-top">
          <h3 class="tl-role">${esc(e.role)}</h3>
          <span class="tl-period">${esc(e.period)}</span>
        </div>
        <div class="tl-company">${esc(e.company)} ${e.location ? `<small>· ${esc(e.location)}</small>` : ""}</div>
        ${(e.points || []).length ? `<ul class="tl-points">${e.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
        <div class="tags">${(e.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div>
      </article>
    </div>`).join(""));

  // Skills
  const icons = {
    code: '<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
    cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>'
  };
  $("#skillsGrid").innerHTML = P.skills.map(s => `
    <div class="card skill-card spot glow-border tilt reveal">
      <div class="skill-icon"><svg viewBox="0 0 24 24">${icons[s.icon] || icons.layers}</svg></div>
      <h3>${esc(s.group)}</h3>
      <div class="skill-list">${s.items.map(i => `<span>${esc(i)}</span>`).join("")}</div>
    </div>`).join("");

  // Projects
  const artColors = ["var(--pink)", "var(--cyan)", "var(--amber)", "var(--violet)", "var(--lime)"];
  $("#projectsGrid").innerHTML = P.projects.map((p, i) => {
    const tag = p.link ? "a" : "div";
    const attrs = p.link ? ` href="${esc(p.link)}" target="_blank" rel="noopener"` : "";
    return `
    <${tag} class="card project spot glow-border tilt reveal"${attrs}>
      <span class="project-art" style="background:${artColors[i % artColors.length]}"></span>
      <span class="project-num">${String(i + 1).padStart(2, "0")} /</span>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.desc)}</p>
      <div class="project-foot">
        <div class="tags">${(p.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div>
        ${p.link ? '<span class="project-link">↗</span>' : ""}
      </div>
    </${tag}>`;
  }).join("");

  // Education & certifications
  const eduHTML = (list, badge) => list.map(e => `
    <div class="card edu-item spot glow-border">
      <span class="edu-badge">${badge}</span>
      <div><h4>${esc(e.title)}</h4><p>${esc(e.org)}</p></div>
      ${e.period ? `<span class="edu-period">${esc(e.period)}</span>` : ""}
    </div>`).join("");
  $("#eduList").innerHTML = eduHTML(P.education, "🎓");
  if (P.certifications && P.certifications.length) {
    $("#certList").innerHTML = eduHTML(P.certifications, "🏅");
  } else {
    $("#certList").closest(".edu-col").remove();
    $("#education .edu-grid").classList.add("single");
    $("#education h2").innerHTML = 'Education <span class="gradient-text">background</span>';
  }

  // Socials
  const socialIcons = {
    linkedin: '<path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/>',
    github: '<path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57v-2.03c-3.34.73-4.04-1.6-4.04-1.6-.55-1.4-1.34-1.77-1.34-1.77-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22v3.29c0 .32.22.7.82.58A12 12 0 0 0 12 .3"/>',
    twitter: '<path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93Zm-1.29 19.5h2.04L6.48 3.24H4.3l13.31 17.41Z"/>',
    email: '<path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4.24-8 5-8-5V6l8 5 8-5v2.24Z"/>'
  };
  const c = P.contact;
  const links = [
    c.email && { k: "email", label: c.email, href: `mailto:${c.email}` },
    c.linkedin && { k: "linkedin", label: "LinkedIn", href: c.linkedin },
    c.github && { k: "github", label: "GitHub", href: c.github },
    c.twitter && { k: "twitter", label: "X / Twitter", href: c.twitter }
  ].filter(Boolean);
  $("#socials").innerHTML = links.map(l => `
    <a class="social magnetic" href="${esc(l.href)}" ${l.k !== "email" ? 'target="_blank" rel="noopener"' : ""}>
      <svg viewBox="0 0 24 24">${socialIcons[l.k]}</svg>${esc(l.label)}
    </a>`).join("");

  // Contact form → Google Forms (if configured), otherwise the visitor's mail client
  const form = $("#contactForm"), status = $("#cfStatus"), submitBtn = $("#cfSubmit");
  const gf = P.googleForm || {};
  const gfReady = gf.formId && gf.fields && Object.values(gf.fields).every(v => /^entry\.\d+$/.test(v) && !/^entry\.0+$/.test(v));
  const setStatus = (msg, kind) => { status.textContent = msg; status.className = `form-status full ${kind || ""}`; };

  // Abuse guards. These only stop bots that use this page; anyone posting directly
  // to Google bypasses them, so also set "Response validation" in the Google Form.
  const LIMITS = { name: 100, email: 254, messageMin: 10, messageMax: 2000 };
  const MIN_FILL_MS = 3000;       // humans don't fill a form within 3 s of page load
  const COOLDOWN_MS = 60 * 1000;  // one submission per browser per minute
  const COOLDOWN_KEY = "cf-last-sent";
  const pageLoadedAt = Date.now();
  const lastSent = () => { try { return +localStorage.getItem(COOLDOWN_KEY) || 0; } catch { return 0; } };
  const markSent = () => { try { localStorage.setItem(COOLDOWN_KEY, String(Date.now())); } catch {} };
  const fakeSuccess = f => { f.reset(); setStatus("Thanks! Your message is on its way.", "ok"); };

  form.addEventListener("submit", async e => {
    e.preventDefault();
    const f = e.target;
    // Bot traps: hidden field filled, or submitted impossibly fast. Pretend it worked
    // so the bot gets no signal to adapt.
    if (f.website.value || Date.now() - pageLoadedAt < MIN_FILL_MS) { fakeSuccess(f); return; }

    const name = f.name.value.trim(), email = f.email.value.trim(), message = f.message.value.trim();
    if (!name || name.length > LIMITS.name) { setStatus(`Please enter your name (up to ${LIMITS.name} characters).`, "err"); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > LIMITS.email) { setStatus("Please enter a valid email address.", "err"); return; }
    if (message.length < LIMITS.messageMin || message.length > LIMITS.messageMax) {
      setStatus(`Message should be ${LIMITS.messageMin}–${LIMITS.messageMax} characters.`, "err"); return;
    }
    const wait = COOLDOWN_MS - (Date.now() - lastSent());
    if (wait > 0) { setStatus(`You've just sent a message. Please wait ${Math.ceil(wait / 1000)} s before sending another.`, "err"); return; }

    if (!gfReady) {
      const subject = encodeURIComponent(`Hello from ${name}`);
      const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
      location.href = `mailto:${c.email}?subject=${subject}&body=${body}`;
      return;
    }

    const data = new URLSearchParams();
    data.append(gf.fields.name, name);
    data.append(gf.fields.email, email);
    data.append(gf.fields.message, message);

    submitBtn.disabled = true;
    submitBtn.firstElementChild.textContent = "Sending…";
    setStatus("");
    try {
      // Google Forms doesn't allow CORS, so the response is opaque: a resolved
      // request means it was delivered; only network failures are detectable.
      await fetch(`https://docs.google.com/forms/d/e/${encodeURIComponent(gf.formId)}/formResponse`, {
        method: "POST", mode: "no-cors", body: data
      });
      markSent();
      f.reset();
      setStatus(`Thanks ${name.split(" ")[0]}! Your message is on its way. I'll get back to you soon.`, "ok");
    } catch {
      setStatus(`Couldn't send right now. Please email me at ${c.email}.`, "err");
    } finally {
      submitBtn.disabled = false;
      submitBtn.firstElementChild.textContent = "Send message ↗";
    }
  });

  /* ---------------- Typing effect ---------------- */
  const typed = $("#typed");
  if (reduceMotion) typed.textContent = P.roles[0];
  else {
    let ri = 0, ci = 0, deleting = false;
    const tick = () => {
      const word = P.roles[ri];
      ci += deleting ? -1 : 1;
      typed.textContent = word.slice(0, ci);
      let wait = deleting ? 40 : 85;
      if (!deleting && ci === word.length) { deleting = true; wait = 1800; }
      else if (deleting && ci === 0) { deleting = false; ri = (ri + 1) % P.roles.length; wait = 350; }
      setTimeout(tick, wait);
    };
    setTimeout(tick, 1200);
  }

  /* ---------------- Mobile nav ---------------- */
  const toggle = $("#navToggle"), navLinks = $("#navLinks");
  toggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  $$("#navLinks a").forEach(a => a.addEventListener("click", () => {
    navLinks.classList.remove("open"); toggle.setAttribute("aria-expanded", "false");
  }));

  /* ---------------- Reveal + counters + active nav ---------------- */
  const animateCount = el => {
    const target = +el.dataset.count, suffix = el.dataset.suffix, t0 = performance.now(), dur = 1600;
    if (reduceMotion) { el.textContent = target + suffix; return; }
    const step = now => {
      const p = Math.min((now - t0) / dur, 1), eased = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add("in");
    setTimeout(() => { en.target.style.transitionDelay = ""; }, 1300);
    const cnt = en.target.querySelector("[data-count]");
    if (cnt) animateCount(cnt);
    io.unobserve(en.target);
  }), { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 0.08}s`; io.observe(el); });

  const navMap = new Map($$(".nav-links a[href^='#']").map(a => [a.getAttribute("href").slice(1), a]));
  const secIO = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) {
      navMap.forEach(a => a.classList.remove("active"));
      const a = navMap.get(en.target.id);
      if (a && !a.classList.contains("nav-cta")) a.classList.add("active");
    }
  }), { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach(s => secIO.observe(s));

  /* ---------------- Scroll-driven: progress bar + timeline fill ---------------- */
  const progress = $(".scroll-progress"), tl = $("#timeline"), tlFill = $("#timelineFill");
  const onScroll = () => {
    const h = document.documentElement;
    progress.style.transform = `scaleX(${h.scrollTop / (h.scrollHeight - h.clientHeight || 1)})`;
    const r = tl.getBoundingClientRect(), vh = innerHeight;
    const p = Math.min(Math.max((vh * 0.6 - r.top) / r.height, 0), 1);
    tlFill.style.height = `${p * 100}%`;
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------------- Pointer effects ---------------- */
  // Spotlight position for cards
  document.addEventListener("pointermove", e => {
    const card = e.target.closest(".spot");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  });

  if (finePointer && !reduceMotion) {
    // 3D tilt
    $$(".tilt").forEach(el => {
      el.addEventListener("pointermove", e => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateX(${-y * 8}deg) rotateY(${x * 10}deg) translateZ(0)`;
      });
      el.addEventListener("pointerleave", () => { el.style.transform = ""; });
    });

    // Magnetic buttons
    $$(".magnetic").forEach(el => {
      el.addEventListener("pointermove", e => {
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
      });
      el.addEventListener("pointerleave", () => { el.style.transform = ""; });
    });

    // Orb parallax
    const orb = $("#orbWrap");
    addEventListener("pointermove", e => {
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      orb.style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 18}deg)`;
    });

    // Custom cursor
    document.body.classList.add("has-cursor");
    const dot = $(".cursor-dot"), ring = $(".cursor-ring");
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    addEventListener("pointermove", e => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate(${mx}px, ${my}px)`;
      ring.classList.toggle("hover", !!e.target.closest("a, button, .tilt, input, textarea"));
    });
    const follow = () => {
      rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
      ring.style.transform = `translate(${rx}px, ${ry}px)`;
      requestAnimationFrame(follow);
    };
    follow();
  }

  /* ---------------- Constellation canvas ---------------- */
  const cv = $("#constellation"), ctx = cv.getContext("2d");
  if (reduceMotion || !ctx) return;
  const colors = ["255,45,149", "139,92,246", "34,211,238", "251,191,36"];
  let W, H, DPR, pts = [];
  const mouse = { x: -9999, y: -9999 };
  const resize = () => {
    DPR = Math.min(devicePixelRatio || 1, 2);
    W = cv.width = innerWidth * DPR; H = cv.height = innerHeight * DPR;
    cv.style.width = innerWidth + "px"; cv.style.height = innerHeight + "px";
    const n = Math.min(Math.floor((innerWidth * innerHeight) / 16000), 110);
    pts = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.35 * DPR, vy: (Math.random() - 0.5) * 0.35 * DPR,
      r: (Math.random() * 1.6 + 0.6) * DPR, c: colors[(Math.random() * colors.length) | 0]
    }));
  };
  resize();
  addEventListener("resize", resize);
  addEventListener("pointermove", e => { mouse.x = e.clientX * DPR; mouse.y = e.clientY * DPR; });
  const LINK = 130;
  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    const link = LINK * DPR;
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      // gentle attraction to mouse
      const dxm = mouse.x - p.x, dym = mouse.y - p.y, dm = Math.hypot(dxm, dym);
      if (dm < 200 * DPR) { p.x += dxm * 0.004; p.y += dym * 0.004; }
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.c},0.9)`; ctx.fill();
      for (let j = i + 1; j < pts.length; j++) {
        const q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < link) {
          ctx.strokeStyle = `rgba(${p.c},${(1 - d / link) * 0.35})`;
          ctx.lineWidth = DPR * 0.7;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  };
  draw();
})();
