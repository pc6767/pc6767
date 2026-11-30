const weddingDate = new Date('2026-12-27T18:48:00+05:30');
const $ = (id) => document.getElementById(id);
function updateCountdown(){
  const diff = Math.max(0, weddingDate - new Date());
  const values = { days: Math.floor(diff / 86400000), hours: Math.floor(diff / 3600000) % 24, minutes: Math.floor(diff / 60000) % 60, seconds: Math.floor(diff / 1000) % 60 };
  Object.entries(values).forEach(([key,value]) => $(key).textContent = String(value).padStart(2,'0'));
}
updateCountdown(); setInterval(updateCountdown,1000);
