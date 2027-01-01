// ===== EINSTELLUNG =====
// Sollen die früheren Projekte zu sehen sein? true = ja, false = nein.
// Gilt für beide Sprachen. Ausgeblendete Texte stehen weiter im Code und sind dort lesbar.
const fruehereProjekteZeigen = true

// Die passenden Regeln stehen in style.css unter FRÜHERE PROJEKTE EIN ODER AUS
document.documentElement.classList.toggle('ohne-fruehere-projekte', !fruehereProjekteZeigen)
