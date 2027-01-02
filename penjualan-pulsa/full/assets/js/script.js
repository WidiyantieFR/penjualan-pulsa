document.querySelector('[data-cetak]')?.addEventListener('click', () => window.print());
// Tanya dulu sebelum menghapus atau membatalkan
document.querySelectorAll('form[data-konfirmasi]').forEach(f =>
  f.addEventListener('submit', ev => { if (!confirm(f.dataset.konfirmasi)) ev.preventDefault(); }));
