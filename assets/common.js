// Utilidades compartidas entre la web pública y el panel de edición.
window.MenuCommon = {
  // Carpeta del sitio (ej. "/menu-pizzeria/"). Varios restaurantes publicados en el mismo
  // usuario.github.io comparten el almacenamiento del navegador, así que cada uno usa su propia clave.
  SITE: location.pathname.replace(/[^/]*$/, ""),
  get DRAFT_KEY() { return "menu-digital:draft:" + this.SITE; },

  // Etiquetas que se pueden marcar en cada plato.
  TAGS: {
    nuevo: { es: "Nuevo", en: "New", icon: "✨" },
    picante: { es: "Picante", en: "Spicy", icon: "🌶️" },
    vegetariano: { es: "Vegetariano", en: "Vegetarian", icon: "🌱" },
  },

  DAYS: {
    es: ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"],
    en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  },

  formatPrice(value, currency) {
    const n = Number(value) || 0;
    const cur = currency || "COP";
    const noDecimals = ["COP", "CLP", "PYG", "JPY"].includes(cur);
    try {
      return new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: cur,
        minimumFractionDigits: noDecimals ? 0 : (n % 1 ? 2 : 0),
        maximumFractionDigits: noDecimals ? 0 : 2,
      }).format(n);
    } catch (e) {
      return "$ " + n.toLocaleString("es-CO");
    }
  },

  mapsLink(business) {
    if (business.mapsUrl && business.mapsUrl.trim()) return business.mapsUrl.trim();
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(business.address || business.name || "");
  },

  slug(text) {
    return (text || "")
      .toLowerCase()
      .normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "item";
  },

  escape(text) {
    return String(text ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  },

  async loadMenu() {
    const res = await fetch("data/menu.json?v=" + Date.now(), { cache: "no-store" });
    if (!res.ok) throw new Error("No se pudo cargar data/menu.json");
    return res.json();
  },

  /* ---------- Horario ---------- */
  toMin(hhmm) {
    const m = /^(\d{1,2}):(\d{2})$/.exec(hhmm || "");
    return m ? +m[1] * 60 + +m[2] : null;
  },
  fmtTime(min) {
    min = ((min % 1440) + 1440) % 1440;
    const h = Math.floor(min / 60), m = min % 60;
    const h12 = h % 12 || 12;
    return `${h12}:${String(m).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`;
  },
  // Día (0 = domingo) y minutos actuales en la zona horaria del restaurante.
  nowIn(timeZone) {
    try {
      const parts = new Intl.DateTimeFormat("en-US", { timeZone: timeZone || "America/Bogota", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
      const get = (t) => parts.find((p) => p.type === t).value;
      const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
      return { day, min: (+get("hour") % 24) * 60 + +get("minute") };
    } catch (e) {
      const d = new Date();
      return { day: d.getDay(), min: d.getHours() * 60 + d.getMinutes() };
    }
  },
  // Devuelve { open: bool, text } o null si no hay horario configurado.
  scheduleStatus(business, lang = "es") {
    const sch = business.schedule;
    if (!sch || !Object.values(sch).some(Boolean)) return null;
    const slot = (d) => {
      const s = sch[String(d)];
      if (!s) return null;
      const o = this.toMin(s.open), c = this.toMin(s.close);
      if (o == null || c == null) return null;
      return { o, c: c <= o ? c + 1440 : c };
    };
    const { day, min } = this.nowIn(business.timezone);
    const en = lang === "en";
    const today = slot(day), yest = slot((day + 6) % 7);
    if (yest && yest.c > 1440 && min < yest.c - 1440) {
      return { open: true, text: en ? `Open now · closes ${this.fmtTime(yest.c)}` : `Abierto ahora · cierra ${this.fmtTime(yest.c)}` };
    }
    if (today && min >= today.o && min < today.c) {
      return { open: true, text: en ? `Open now · closes ${this.fmtTime(today.c)}` : `Abierto ahora · cierra ${this.fmtTime(today.c)}` };
    }
    if (today && min < today.o) {
      return { open: false, text: en ? `Closed · opens today ${this.fmtTime(today.o)}` : `Cerrado · abre hoy ${this.fmtTime(today.o)}` };
    }
    for (let k = 1; k <= 7; k++) {
      const s = slot((day + k) % 7);
      if (!s) continue;
      const when = k === 1 ? (en ? "tomorrow" : "mañana") : (en ? "on " : "el ") + this.DAYS[en ? "en" : "es"][(day + k) % 7];
      return { open: false, text: en ? `Closed · opens ${when} ${this.fmtTime(s.o)}` : `Cerrado · abre ${when} ${this.fmtTime(s.o)}` };
    }
    return { open: false, text: en ? "Closed" : "Cerrado" };
  },
};
