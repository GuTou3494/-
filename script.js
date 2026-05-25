// ===== 写真数据 =====
const galleryData = [
  { id: 1,  title: '奶龙的微笑',       date: '2026-05-20', cat: 'daily',    color: 'ff9a9e,fecfef', tag: '日常',    filename: '0ea8122b35.jpg' },
  { id: 2,  title: '午后阳光',          date: '2026-05-18', cat: 'daily',    color: 'a1c4fd,c2e9fb', tag: '日常',    filename: '3b20caa345.jpg' },
  { id: 3,  title: '奶龙小厨师',       date: '2026-05-15', cat: 'cosplay',  color: 'fbc2eb,a6c1ee', tag: 'cosplay', filename: '3d1e74f59b.jpg' },
  { id: 4,  title: '花园漫步',          date: '2026-05-12', cat: 'daily',    color: 'a8edea,fed6e3', tag: '日常',    filename: '642b16a356.jpg' },
  { id: 5,  title: '端午节奶龙',       date: '2026-05-05', cat: 'festival', color: 'f6d365,fda085', tag: '节日',    filename: '65ccafed9b.jpg' },
  { id: 6,  title: '超级英雄奶龙',     date: '2026-04-28', cat: 'cosplay',  color: 'a18cd1,fbc2eb', tag: 'cosplay', filename: '7b1d2e8232.jpg' },
  { id: 7,  title: '极简线条奶龙',     date: '2026-03-20', cat: 'art',      color: 'e0c3fc,8ec5fc', tag: '艺术',    filename: '9af739fd65.jpg' },
];

const itemsPerPage = 8;
let currentFilter = 'all';
let visibleCount = itemsPerPage;
let currentLightboxIndex = -1;
let filteredData = [...galleryData];

// ===== 获取图片 URL =====
function getImageUrl(item, w, h) {
  if (item.filename) {
    return `images/${item.filename}`;
  }
  const text = encodeURIComponent(item.title);
  return `https://placehold.co/${w}x${h}/${item.color}/ffffff?text=${text}&font=noto-sans`;
}

// ===== 渲染画廊 =====
function renderGallery(data, count) {
  const grid = document.getElementById('galleryGrid');
  const items = data.slice(0, count);

  grid.innerHTML = items.map((item, idx) => {
    const realIdx = data.indexOf(item);
    return `
      <div class="gallery-card" data-index="${realIdx}" data-cat="${item.cat}" onclick="openLightbox(${realIdx})">
        <div class="card-image">
          <img
            class="img-placeholder"
            src="${getImageUrl(item)}"
            alt="${item.title}"
            loading="lazy"
          >
          <div class="card-overlay">
            <span class="zoom-icon">🔍</span>
          </div>
        </div>
        <div class="card-info">
          <div class="card-title">${item.title}</div>
          <div class="card-date">${item.date}</div>
          <span class="card-tag">${item.tag}</span>
        </div>
      </div>
    `;
  }).join('');

  // 更新加载更多按钮
  const loadMoreBtn = document.getElementById('loadMore');
  if (count >= data.length) {
    loadMoreBtn.style.display = 'none';
  } else {
    loadMoreBtn.style.display = 'inline-flex';
  }
}

// ===== 筛选 =====
function filterGallery(cat) {
  currentFilter = cat;
  visibleCount = itemsPerPage;
  filteredData = cat === 'all'
    ? [...galleryData]
    : galleryData.filter(item => item.cat === cat);

  renderGallery(filteredData, visibleCount);

  // 更新筛选按钮
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === cat);
  });
}

// ===== 加载更多 =====
function loadMore() {
  visibleCount += itemsPerPage;
  renderGallery(filteredData, visibleCount);
}

// ===== 灯箱 =====
function openLightbox(index) {
  currentLightboxIndex = index;
  const item = filteredData[index];
  document.getElementById('lightboxImg').src = getImageUrl(item, 800, 800);
  document.getElementById('lightboxCaption').textContent = `${item.title} — ${item.date}`;
  document.getElementById('lightbox').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('active');
  document.body.style.overflow = '';
  currentLightboxIndex = -1;
}

function prevLightbox() {
  if (filteredData.length === 0) return;
  currentLightboxIndex = (currentLightboxIndex - 1 + filteredData.length) % filteredData.length;
  const item = filteredData[currentLightboxIndex];
  document.getElementById('lightboxImg').src = getImageUrl(item, 800, 800);
  document.getElementById('lightboxCaption').textContent = `${item.title} — ${item.date}`;
}

function nextLightbox() {
  if (filteredData.length === 0) return;
  currentLightboxIndex = (currentLightboxIndex + 1) % filteredData.length;
  const item = filteredData[currentLightboxIndex];
  document.getElementById('lightboxImg').src = getImageUrl(item, 800, 800);
  document.getElementById('lightboxCaption').textContent = `${item.title} — ${item.date}`;
}

// ===== 移动端菜单 =====
function toggleMenu() {
  document.querySelector('.nav-menu').classList.toggle('open');
}

// ===== 导航滚动效果 =====
function handleScroll() {
  const navbar = document.querySelector('.navbar');
  navbar.classList.toggle('scrolled', window.scrollY > 50);

  // 更新导航高亮
  const sections = ['home', 'gallery', 'about'];
  let current = 'home';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 200) {
      current = id;
    }
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}

// ===== 数字递增动画 =====
function animateStats() {
  const statsSection = document.getElementById('about');
  const statNumbers = document.querySelectorAll('.stat-number');
  let animated = false;

  function run() {
    if (animated) return;
    const rect = statsSection.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      animated = true;
      statNumbers.forEach(el => {
        const target = parseInt(el.dataset.count);
        const duration = 2000;
        const start = performance.now();

        function update(now) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.floor(eased * target);
          if (progress < 1) requestAnimationFrame(update);
          else el.textContent = target;
        }

        requestAnimationFrame(update);
      });
    }
  }

  window.addEventListener('scroll', run);
  run(); // 初始检查
}

// ===== 事件绑定 =====
document.addEventListener('DOMContentLoaded', () => {
  // 初始渲染
  renderGallery(filteredData, visibleCount);

  // 筛选按钮
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => filterGallery(btn.dataset.filter));
  });

  // 加载更多
  document.getElementById('loadMore').addEventListener('click', loadMore);

  // 灯箱
  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  document.getElementById('lightboxPrev').addEventListener('click', prevLightbox);
  document.getElementById('lightboxNext').addEventListener('click', nextLightbox);
  document.getElementById('lightbox').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeLightbox();
  });

  // 移动端菜单
  document.querySelector('.hamburger').addEventListener('click', toggleMenu);

  // 关闭移动端菜单（点击链接时）
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      document.querySelector('.nav-menu').classList.remove('open');
    });
  });

  // 滚动
  window.addEventListener('scroll', handleScroll);

  // 键盘
  document.addEventListener('keydown', (e) => {
    if (currentLightboxIndex === -1) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') prevLightbox();
    if (e.key === 'ArrowRight') nextLightbox();
  });

  // 统计动画
  animateStats();
});
