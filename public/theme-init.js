// Apply the saved theme before first paint to avoid a flash. Default is light.
try {
  if (localStorage.getItem('theme') === 'dark') {
    document.documentElement.dataset.theme = 'dark';
    document.querySelector('meta[name="theme-color"]').setAttribute('content', '#0c1410');
  }
} catch (e) {}
