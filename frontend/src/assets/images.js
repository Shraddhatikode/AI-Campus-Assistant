// Remote placeholder campus photos (Unsplash). Replace with your own campus photos in /public/images.
const u = (id, w = 1600) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
export const IMG = {
  hero: u('photo-1562774053-701939374585'),
  library: u('photo-1521587760476-6c12a4b040da', 900),
  lab: u('photo-1581093588401-fbb62a02f120', 900),
  sports: u('photo-1461896836934-ffe607ba8211', 900),
  hostel: u('photo-1555854877-bab0e564b8d5', 900),
  event: u('photo-1523580846011-d3a5bc25702b', 900),
  class: u('photo-1523050854058-8df90110c9f1', 900),
};
