(function () {
  // 1. Theme toggle with localStorage persistence
  const root = document.documentElement;
  const themeBtn = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    localStorage.setItem('rajab_web_theme', theme);
    if (themeIcon) {
      themeIcon.textContent = theme === 'dark' ? '☀' : '☾';
    }
  }

  const savedTheme = localStorage.getItem('rajab_web_theme');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    applyTheme(savedTheme);
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  // 2. Interactive 6-font reader demo
  const previewText = document.getElementById('previewDuaText');
  const fontPills = document.querySelectorAll('#fontPills .pill');
  const sizeSlider = document.getElementById('fontSizeSlider');
  const sizeVal = document.getElementById('fontSizeVal');

  fontPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      fontPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      const family = pill.getAttribute('data-font');
      if (previewText && family) {
        previewText.style.fontFamily = `'${family}', serif`;
      }
    });
  });

  if (sizeSlider && previewText && sizeVal) {
    sizeSlider.addEventListener('input', (e) => {
      const val = e.target.value;
      sizeVal.textContent = val;
      previewText.style.fontSize = `${val}px`;
    });
  }

  // 3. Load version.json dynamically to sync website & app release metadata
  async function loadReleaseManifest() {
    try {
      const res = await fetch('./version.json', { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();

      const version = data.latest_version || '2.1.0';
      const sizeMb = data.apk_size_mb ? `${Number(data.apk_size_mb).toFixed(1)} MB` : '';
      const date = data.release_date || '';
      const apkUrl = data.apk_url || '#install';

      const heroBtn = document.getElementById('heroDownloadBtn');
      const heroMeta = document.getElementById('heroVersionMeta');
      const navBtn = document.getElementById('navDownloadBtn');
      const relBadge = document.getElementById('releaseVersionBadge');
      const relMeta = document.getElementById('releaseMeta');
      const relBtn = document.getElementById('releaseDownloadBtn');
      const footerVer = document.getElementById('footerVersion');
      const changelogEl = document.getElementById('changelogList');

      if (heroBtn) heroBtn.href = apkUrl;
      if (navBtn) navBtn.href = apkUrl;
      if (relBtn) relBtn.href = apkUrl;
      if (heroMeta) heroMeta.textContent = `الإصدار ${version}${sizeMb ? ` • ${sizeMb}` : ''}`;
      if (relBadge) relBadge.textContent = `الإصدار ${version}`;
      if (relMeta) relMeta.textContent = `تاريخ الإصدار: ${date}${sizeMb ? ` • الحجم: ${sizeMb}` : ''}`;
      if (footerVer) footerVer.textContent = `الإصدار ${version}`;

      if (changelogEl && Array.isArray(data.changelog) && data.changelog.length > 0) {
        changelogEl.innerHTML = '';
        data.changelog.forEach((item) => {
          const li = document.createElement('li');
          li.textContent = item;
          changelogEl.appendChild(li);
        });
      }
    } catch (_) {
      // Graceful fallback when opened directly via file://
    }
  }

  loadReleaseManifest();
})();
