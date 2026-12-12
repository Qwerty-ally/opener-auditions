// Shared by index.html and judge.html
window.CRIT = [
  ["pitch", "Pitch & accuracy", "Hitting the notes, staying in tune"],
  ["tone", "Vocal tone", "Quality and character of the voice"],
  ["breath", "Breath & control", "Sustain, dynamics, steady phrasing"],
  ["lyrics", "Lyrics", "Writing that says something"],
  ["melody", "Melody & hooks", "Memorable, original tunes"],
  ["variety", "Range of the three songs", "Each song shows something new"],
  ["presence", "Stage presence", "Confidence and owning the moment"],
  ["connect", "Connection", "Feels like they're singing to us"],
  ["move", "Movement & dance", "Bonus energy; not required"],
  ["fit", "Opener fit", "Would warm up this crowd"]
];
window.$ = s => document.querySelector(s);
window.esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
window.getClient = () => {
  const c = window.SITE_CONFIG || {};
  if (!window.supabase || !c.SUPABASE_URL || c.SUPABASE_URL.startsWith("PASTE")) return null;
  return window.supabase.createClient(c.SUPABASE_URL, c.SUPABASE_ANON_KEY);
};
window.barsHTML = scores => CRIT.map(([k, l]) => {
  const v = +(scores?.[k]) || 0;
  return `<div class="bar"><span>${l}</span><i><em style="width:${v * 10}%"></em></i><b>${v}</b></div>`;
}).join("");
