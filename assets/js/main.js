/* ============================================================
   SPOTILOVE — main.js
   Semua teks/data diambil dari assets/js/config.js
   ============================================================ */
(function () {
  "use strict";

  const C = window.SPOTILOVE || {};
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  /* ---------- helpers ---------- */
  const esc = (s) =>
    String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#039;");

  const store = {
    get(k, fallback) {
      try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback; }
      catch (e) { return fallback; }
    },
    set(k, v) {
      try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ }
    },
  };

  let toastTimer = null;
  function toast(msg, ms) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), ms || 2600);
  }

  function timeAgo(ms) {
    const diff = Math.max(0, Date.now() - ms);
    const m = Math.floor(diff / 60000);
    if (m < 1) return "baru saja";
    if (m < 60) return m + " mnt lalu";
    const h = Math.floor(m / 60);
    if (h < 24) return h + " jam lalu";
    const d = Math.floor(h / 24);
    return d + " hari lalu";
  }

  /* ---------- guest name dari URL (?to=Nama atau ?guest=Nama) ---------- */
  const params = new URLSearchParams(location.search);
  const guest =
    params.get("to") || params.get("guest") || params.get("kepada") || "";

  /* ============================================================
     1. ISI KONTEN DARI CONFIG
     ============================================================ */
  function renderContent() {
    const cp = C.couple || {};
    const g = cp.groom || {}, b = cp.bride || {};

    document.title = `The Wedding Of ${cp.groomShort || ""} & ${cp.brideShort || ""} — Undangan Digital`;
    $("#cover-album").textContent = cp.albumTitle || "Our Special Playlist";
    $("#cover-groom").textContent = cp.groomShort || "";
    $("#cover-bride").textContent = cp.brideShort || "";
    $("#cover-guest").textContent = guest || "Tamu Undangan";

    $("#hero-names").textContent = `${cp.groomShort || ""} & ${cp.brideShort || ""}`;
    $("#hero-date").textContent = cp.dateLine || "";
    $("#playlist-name").textContent = cp.albumTitle || "Our Special Playlist";
    $("#playlist-owner").textContent = `${cp.groomShort || ""} & ${cp.brideShort || ""}`;
    $("#closing-names").textContent = `${cp.groomShort || ""} & ${cp.brideShort || ""}`;
    $("#groom-name").textContent = g.name || "";
    $("#groom-role").textContent = g.role || "";
    $("#groom-parents").textContent = g.parents || "";
    $("#bride-name").textContent = b.name || "";
    $("#bride-role").textContent = b.role || "";
    $("#bride-parents").textContent = b.parents || "";

    const ig = (u) => (u ? `https://instagram.com/${String(u).replace(/^@/, "")}` : "#");
    $("#groom-ig").href = ig(g.instagram);
    $("#groom-ig").querySelector("span").textContent = "@" + String(g.instagram || "").replace(/^@/, "");
    $("#bride-ig").href = ig(b.instagram);
    $("#bride-ig").querySelector("span").textContent = "@" + String(b.instagram || "").replace(/^@/, "");

    /* quote */
    const q = C.quote || {};
    if (q.enabled !== false && q.text) {
      $("#quote").hidden = false;
      $("#quote-text").textContent = q.text;
      $("#quote-src").textContent = q.source || "";
    }

    /* playlist */
    const list = C.playlist || [];
    $("#playlist-count").textContent = `${list.length} tracks`;
    const tracksEl = $("#tracks");
    tracksEl.innerHTML = list
      .map(
        (t, i) => `
      <li class="track-row ${i === 0 ? "active" : ""}">
        <span class="track-no">${i + 1}</span>
        <img class="track-cover" src="${esc(t.img)}" alt="" loading="lazy" />
        <div class="track-info"><b>${esc(t.title)}</b><span>${esc(t.sub)}</span></div>
        <span class="track-dur">${esc(t.dur)}</span>
      </li>`
      )
      .join("");

    /* events */
    const ev = (cfg, prefix) => {
      $(`#${prefix}-label`).textContent = cfg.label || "";
      $(`#${prefix}-day`).textContent = cfg.day || "";
      $(`#${prefix}-date`).textContent = String(cfg.date || "").toUpperCase();
      $(`#${prefix}-time`).textContent = cfg.time || "";
      $(`#${prefix}-venue`).textContent = cfg.venue || "";
      $(`#${prefix}-addr`).textContent = cfg.address || "";
      $(`#${prefix}-maps`).href = cfg.mapsUrl || "#";
      $(`#${prefix}-cal`).href = gcalUrl(
        `${cfg.label} — ${cp.groomShort} & ${cp.brideShort}`,
        cfg.date, cfg.time, cfg.venue + ", " + cfg.address
      );
    };
    ev(C.akad || {}, "akad");
    ev(C.resepsi || {}, "resepsi");

    /* gift */
    const banksEl = $("#gift-banks");
    banksEl.innerHTML = (C.gift.banks || [])
      .map(
        (bk) => `
      <div class="bank-card reveal">
        <div class="bank-logo">${esc(bk.bank)}</div>
        <div class="bank-info">
          <div class="bank-no">${esc(bk.no)}</div>
          <div class="bank-an">a.n. ${esc(bk.an)}</div>
        </div>
        <button class="copy-mini" type="button" data-copy="${esc(bk.no)}">
          <svg viewBox="0 0 24 24" width="13" height="13"><rect x="9" y="9" width="11" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
          Salin
        </button>
      </div>`
      )
      .join("");

    if (C.gift.qrisImage) {
      const card = $("#gift-qris");
      const img = $("#qris-img");
      card.hidden = false;
      img.src = C.gift.qrisImage;
      img.onerror = () => { card.hidden = true; };
      $("#qris-an").textContent = "a.n. " + (C.gift.qrisAn || "");
    }
    const ad = C.gift.address || {};
    $("#gift-addr-title").textContent = ad.title || "Kirim Kado Fisik";
    $("#gift-addr-an").textContent = "a.n. " + (ad.an || "");
    $("#gift-addr-text").textContent = ad.text || "";

    /* song */
    const song = C.song || {};
    $("#pb-title").textContent = song.title || "Our Wedding Day";
    $("#pb-artist").textContent = song.artist || `${cp.groomShort} & ${cp.brideShort}`;
    $("#pt-dur").textContent = "0:00";
  }

  /* Google Calendar link builder */
  function gcalUrl(title, dateStr, timeStr, location) {
    const start = new Date(C.eventDateISO || Date.now());
    const dur = /akad/i.test(title) ? 2 : 3.5; // estimasi durasi (jam)
    const end = new Date(start.getTime() + dur * 3600 * 1000);
    const f = (d) => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
    const q = new URLSearchParams({
      action: "TEMPLATE",
      text: title,
      dates: `${f(start)}/${f(end)}`,
      details: "Diundang melalui undangan digital SpotiLove",
      location: location || "",
    });
    return `https://calendar.google.com/calendar/render?${q.toString()}`;
  }

  /* ============================================================
     2. COUNTDOWN
     ============================================================ */
  function startCountdown() {
    const target = new Date(C.eventDateISO).getTime();
    if (isNaN(target)) return;
    const pad = (n) => String(n).padStart(2, "0");
    const tick = () => {
      let diff = target - Date.now();
      if (diff <= 0) {
        $("#cd-d").textContent = "00"; $("#cd-h").textContent = "00";
        $("#cd-m").textContent = "00"; $("#cd-s").textContent = "00";
        $("#cd-note").textContent = "Hari bahagia telah tiba! Terima kasih atas doa & restunya.";
        return;
      }
      const d = Math.floor(diff / 864e5);
      const h = Math.floor((diff % 864e5) / 36e5);
      const m = Math.floor((diff % 36e5) / 6e4);
      const s = Math.floor((diff % 6e4) / 1000);
      $("#cd-d").textContent = pad(d);
      $("#cd-h").textContent = pad(h);
      $("#cd-m").textContent = pad(m);
      $("#cd-s").textContent = pad(s);
    };
    tick();
    setInterval(tick, 1000);
  }

  /* ============================================================
     3. MUSIK — mp3 kalau ada, kalau tidak: piano Web Audio
     ============================================================ */
  const Player = {
    usingSynth: false,
    audio: null,
    ctx: null,
    playing: false,
    fakeDur: 222,          // durasi tampil di mode synth (3:42)
    synthElapsed: 0,
    synthStamp: 0,
    schedulerId: null,
    nextNoteTime: 0,
    step: 0,

    init() {
      const src = (C.song && C.song.src) || "assets/audio/song.mp3";
      const a = new Audio();
      a.preload = "auto";
      a.loop = true;
      a.src = src;
      a.addEventListener("error", () => {
        if (this.playing) this.playSynth();
        this.usingSynth = true;
        this.updateDurationLabel();
      });
      a.addEventListener("loadedmetadata", () => this.updateDurationLabel());
      a.addEventListener("timeupdate", () => {
        if (!this.usingSynth && this.playing) this.paintProgress(a.currentTime, a.duration || 0);
      });
      a.addEventListener("ended", () => { /* loop=true menghandle */ });
      this.audio = a;
    },

    updateDurationLabel() {
      const dur = this.usingSynth ? this.fakeDur : (this.audio && isFinite(this.audio.duration) ? this.audio.duration : this.fakeDur);
      $("#pt-dur").textContent = fmtTime(dur);
    },

    async toggle() {
      if (this.playing) { this.pause(); return; }
      await this.play();
    },

    async play() {
      if (!this.usingSynth && this.audio && this.audio.error === null && this.audio.networkState !== 3) {
        try {
          await this.audio.play();
          this.playing = true;
        } catch (e) {
          this.usingSynth = true;
        }
      }
      if (this.usingSynth) {
        this.playSynth();
        this.playing = true;
      }
      this.paintState();
      if (this.usingSynth) this.runFakeProgress();
    },

    pause() {
      if (this.usingSynth) {
        this.pauseSynth();
        if (this.ctx) this.synthElapsed += this.ctx.currentTime - this.synthStamp;
      } else if (this.audio) {
        this.audio.pause();
      }
      this.playing = false;
      this.paintState();
    },

    /* ----- synth (music box, Canon in D) ----- */
    playSynth() {
      if (!this.ctx) this.buildSynth();
      if (this.ctx.state === "suspended") this.ctx.resume();
      this.synthStamp = this.ctx.currentTime;
      this.startScheduler();
    },
    pauseSynth() {
      this.stopScheduler();
      if (this.ctx && this.ctx.state === "running") this.ctx.suspend();
    },
    buildSynth() {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) { this.usingSynth = false; return; }
      const ctx = new AC();
      this.ctx = ctx;

      const master = ctx.createGain();
      master.gain.value = 0.14;
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass"; lp.frequency.value = 3200;
      const delay = ctx.createDelay(1);
      delay.delayTime.value = 0.34;
      const fb = ctx.createGain(); fb.gain.value = 0.22;
      const wet = ctx.createGain(); wet.gain.value = 0.2;
      delay.connect(fb); fb.connect(delay);
      lp.connect(master); lp.connect(delay); delay.connect(wet); wet.connect(master);
      master.connect(ctx.destination);
      this._out = lp;

      // Canon in D — progresi akor; melodi arpeggio music box + bass di step pertama
      const N = (n) => 440 * Math.pow(2, (n - 69) / 12); // midi → Hz
      const chords = [
        [50, 57, 62, 66], [45, 52, 57, 61], [47, 54, 59, 62], [42, 49, 54, 57],
        [43, 50, 55, 59], [38, 50, 57, 62], [43, 50, 59, 62], [45, 52, 57, 61],
      ];
      const pattern = [0, 1, 2, 3, 2, 1, 2, 3]; // indeks nada akor
      this._seq = [];
      chords.forEach((ch) => {
        pattern.forEach((p) => {
          this._seq.push({ f: N(ch[p] + 24), v: 0.9 });
        });
      });
      this._chords = chords;
      this._N = N;
      this._seqLen = this._seq.length * 0.42; // detik per putaran progresi
      this.nextNoteTime = 0;
    },
    note(f, when, vel, dur) {
      const ctx = this.ctx;
      const o = ctx.createOscillator();
      o.type = "triangle";
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, when);
      g.gain.exponentialRampToValueAtTime(vel * 0.5, when + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, when + (dur || 1.4));
      o.frequency.value = f;
      o.connect(g); g.connect(this._out);
      o.start(when); o.stop(when + (dur || 1.5) + 0.05);
    },
    startScheduler() {
      const ctx = this.ctx;
      this.nextNoteTime = ctx.currentTime + 0.08;
      this.step = Math.floor(((this.synthElapsed % this._seqLen) / 0.42)) % this._seq.length;
      this.schedulerId = setInterval(() => {
        while (this.nextNoteTime < ctx.currentTime + 0.6) {
          const idx = this.step % this._seq.length;
          const ev = this._seq[idx];
          const chordIdx = Math.floor(idx / 8);
          this.note(ev.f, this.nextNoteTime, ev.v);
          if (idx % 8 === 0) {
            // bass akor (oktaf rendah, panjang, lembut)
            this.note(this._N(this._chords[chordIdx][0]), this.nextNoteTime, 0.45, 3.2);
          }
          this.step = (this.step + 1) % this._seq.length;
          this.nextNoteTime += 0.42;
        }
      }, 120);
    },
    stopScheduler() {
      clearInterval(this.schedulerId);
      this.schedulerId = null;
    },
    runFakeProgress() {
      const loop = () => {
        if (!this.playing || !this.usingSynth) return;
        const el = this.synthElapsed + (this.ctx ? this.ctx.currentTime - this.synthStamp : 0);
        const t = el % this.fakeDur;
        this.paintProgress(t, this.fakeDur);
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    },

    paintProgress(cur, dur) {
      const pct = dur ? Math.min(100, (cur / dur) * 100) : 0;
      $("#hero-progress .progress-bar i").style.width = pct + "%";
      $("#pb-progress-bar").style.width = pct + "%";
      $("#pt-cur").textContent = fmtTime(cur);
      if (isFinite(dur) && dur > 0) $("#pt-dur").textContent = fmtTime(dur);
    },
    paintState() {
      const playing = this.playing;
      $$(".ic-play").forEach((el) => el.toggleAttribute("hidden", playing));
      $$(".ic-pause").forEach((el) => el.toggleAttribute("hidden", !playing));
      document.querySelector(".eq").classList.toggle("paused", !playing);
      $("#pb-eq").classList.toggle("paused", !playing);
    },
  };

  function fmtTime(sec) {
    sec = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return m + ":" + String(s).padStart(2, "0");
  }

  /* ============================================================
     4. COVER OPEN
     ============================================================ */
  function setupCover() {
    const overlay = $("#cover-overlay");
    const btn = $("#btn-open");
    btn.addEventListener("click", async () => {
      overlay.classList.add("open");
      document.body.classList.remove("locked");
      $("#playerbar").classList.add("up");
      await Player.play();
      if (guest) toast(`Selamat datang, ${guest}!`);
      else toast("Terima kasih sudah membuka undangan kami!");
      setTimeout(() => overlay.remove(), 1000);
    });
  }

  /* ============================================================
     5. LIKE, SHARE, COPY
     ============================================================ */
  function setupInteractions() {
    /* like */
    const baseLikes = 128;
    const likedKey = "spotilove_liked";
    const likeCount = () => baseLikes + store.get(likedKey, 0);
    const paintLike = () => {
      $("#like-count").textContent = likeCount();
      $("#btn-like").classList.toggle("liked", store.get(likedKey, 0) > 0);
    };
    paintLike();
    $("#btn-like").addEventListener("click", () => {
      const cur = store.get(likedKey, 0);
      store.set(likedKey, cur > 0 ? 0 : 1);
      paintLike();
      if (!cur) toast("Makasih buat like-nya!");
    });

    /* share */
    const copyText = async (text) => {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (e) {
        const ta = document.createElement("textarea");
        ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); return true; }
        catch (e2) { return false; }
        finally { ta.remove(); }
      }
    };
    $("#btn-share").addEventListener("click", async () => {
      const url = new URL(location.href);
      url.searchParams.set("to", guest || "Tamu Undangan");
      const ok = await copyText(url.toString());
      toast(ok ? "Link undangan disalin, siap dibagikan!" : "Gagal menyalin link");
    });

    /* copy buttons (bank + alamat) */
    document.addEventListener("click", async (e) => {
      const mini = e.target.closest("[data-copy]");
      if (mini) {
        const ok = await copyText(mini.getAttribute("data-copy"));
        if (ok) {
          mini.classList.add("copied");
          const old = mini.innerHTML;
          mini.innerHTML = "Tersalin";
          setTimeout(() => { mini.classList.remove("copied"); mini.innerHTML = old; }, 1800);
        }
        return;
      }
      const cb = e.target.closest("[data-copy-target]");
      if (cb) {
        const text = document.getElementById(cb.getAttribute("data-copy-target")).textContent.trim();
        const ok = await copyText(text);
        toast(ok ? "Alamat disalin!" : "Gagal menyalin");
      }
    });
  }

  /* ============================================================
     6. RSVP + WISHES
     ============================================================ */
  const WISH_KEY = "spotilove_wishes_v1";
  const badgeMap = { hadir: ["Hadir", "hadir"], ragu: ["Masih Ragu", "ragu"], tidak: ["Tidak Hadir", "tidak"] };

  function seedWishes() {
    let wishes = store.get(WISH_KEY, null);
    if (wishes === null) {
      wishes = (C.sampleWishes || []).map((w) => ({
        id: "s" + Math.random().toString(36).slice(2),
        name: w.name, attend: w.attend, guests: w.guests || 1,
        message: w.message, ts: Date.now() - (w.minutesAgo || 30) * 60000,
      }));
      store.set(WISH_KEY, wishes);
    }
    return wishes;
  }

  function paintWishes() {
    const wishes = seedWishes().slice().sort((a, b) => b.ts - a.ts);
    const yes = wishes.filter((w) => w.attend === "hadir").reduce((s, w) => s + (w.guests || 1), 0);
    $("#wish-count").textContent = wishes.length;
    $("#wish-yes").textContent = yes;
    $("#wishes").innerHTML = wishes
      .map((w) => {
        const [label, cls] = badgeMap[w.attend] || badgeMap.hadir;
        const initial = (w.name || "?").trim().charAt(0).toUpperCase();
        return `
        <div class="wish">
          <div class="wish-avatar">${esc(initial)}</div>
          <div class="wish-body">
            <div class="wish-top">
              <span class="wish-name">${esc(w.name)}</span>
              <span class="wish-badge ${cls}">${label}${w.attend === "hadir" && w.guests ? ` \u00B7 ${w.guests} org` : ""}</span>
            </div>
            <p class="wish-msg">${esc(w.message)}</p>
            <p class="wish-time">${timeAgo(w.ts)}</p>
          </div>
        </div>`;
      })
      .join("");
  }

  function setupRSVP() {
    if (guest) $("#f-name").value = guest;
    const form = $("#rsvp-form");
    const guestsField = $("#guests-field");
    const syncGuests = () => {
      const v = form.querySelector('input[name="attend"]:checked').value;
      guestsField.style.display = v === "hadir" ? "flex" : "none";
    };
    form.addEventListener("change", syncGuests);
    syncGuests();

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#f-name").value.trim();
      const message = $("#f-message").value.trim();
      if (!name || !message) { toast("Nama dan ucapan wajib diisi ya"); return; }
      const attend = form.querySelector('input[name="attend"]:checked').value;
      const guests = attend === "hadir" ? parseInt($("#f-guests").value, 10) || 1 : 0;
      const wishes = seedWishes();
      wishes.push({ id: Date.now().toString(36), name, attend, guests, message, ts: Date.now() });
      store.set(WISH_KEY, wishes);
      paintWishes();
      form.reset();
      if (guest) $("#f-name").value = guest;
      form.querySelector('input[value="hadir"]').checked = true;
      syncGuests();
      toast("Ucapan terkirim. Terima kasih!");
      $("#wishes").scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
    paintWishes();
  }

  /* ============================================================
     7. REVEAL ON SCROLL
     ============================================================ */
  function setupReveal() {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("visible");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    $$(".reveal").forEach((el) => io.observe(el));
  }

  /* ============================================================
     BOOT
     ============================================================ */
  document.addEventListener("DOMContentLoaded", () => {
    renderContent();
    startCountdown();
    Player.init();
    setupCover();
    setupInteractions();
    setupRSVP();
    setupReveal();

    $("#hero-play").addEventListener("click", () => Player.toggle());
    $("#pb-play").addEventListener("click", () => Player.toggle());

    // tombol dekoratif (prev/next) → kecilkan ekspektasi
    $$("[data-deco]").forEach((b) =>
      b.addEventListener("click", () => toast("Track selanjutnya: I do!"))
    );
  });
})();
