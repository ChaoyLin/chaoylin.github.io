try {
  const saved = localStorage.getItem('cl-theme');
  if (saved === 'dark' || saved === 'light') document.documentElement.dataset.theme = saved;
} catch { /* A local file can render even when storage is unavailable. */ }
