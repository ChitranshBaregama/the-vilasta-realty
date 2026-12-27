// Client review only: four brand themes, chosen with ?option=a, b, c or d. Loaded in <head> so the right theme shows first.
// After the client chooses, keep that theme's rules from options.css and delete this file and optionBar() in app.js.
const OPTIONS = {
  a: ['Evening', ''],
  b: ['Rose Metal', 'family=Marcellus&family=Figtree:wght@400..700'],
  c: ['Haveli', 'family=Rozha+One&family=Mukta:wght@400;600;700'],
  d: ['Daylight', 'family=Jost:wght@400..700'],
};
let option = (new URLSearchParams(location.search).get('option') || '').toLowerCase();
try {
  if (!OPTIONS[option]) option = sessionStorage.getItem('vilasta-option');
  if (OPTIONS[option]) sessionStorage.setItem('vilasta-option', option);
} catch { /* storage unavailable */ }
if (!OPTIONS[option]) option = 'a';
document.documentElement.dataset.option = option;
if (OPTIONS[option][1]) document.head.insertAdjacentHTML('beforeend', `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${OPTIONS[option][1]}&display=swap">`);
