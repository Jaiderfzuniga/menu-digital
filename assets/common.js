// Utilidades compartidas entre la web pública y el panel de edición.
window.MenuCommon = {
  DRAFT_KEY: "menu-digital:draft",

  formatPrice(value, currency) {
    const n = Number(value) || 0;
    try {
      return new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: currency || "COP",
        maximumFractionDigits: 0,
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
};
