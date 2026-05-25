// ===== 写真数据 =====
const galleryData = [
  { id: 1,  title: '奶龙的微笑',       date: '2026-05-20', cat: 'daily',   color: 'ff9a9e,fecfef', tag: '日常' },
  { id: 2,  title: '午后阳光',          date: '2026-05-18', cat: 'daily',   color: 'a1c4fd,c2e9fb', tag: '日常' },
  { id: 3,  title: '奶龙小厨师',       date: '2026-05-15', cat: 'cosplay', color: 'fbc2eb,a6c1ee', tag: 'cosplay' },
  { id: 4,  title: '新年快乐',          date: '2026-02-10', cat: 'festival',color: 'ffecd2,fcb69f', tag: '节日' },
  { id: 5,  title: '花园漫步',          date: '2026-05-12', cat: 'daily',   color: 'a8edea,fed6e3', tag: '日常' },
  { id: 6,  title: '奶龙小画家',       date: '2026-05-08', cat: 'art',     color: 'd4fc79,96e6a1', tag: '艺术' },
  { id: 7,  title: '端午节奶龙',       date: '2026-05-05', cat: 'festival',color: 'f6d365,fda085', tag: '节日' },
  { id: 8,  title: '超级英雄奶龙',     date: '2026-04-28', cat: 'cosplay', color: 'a18cd1,fbc2eb', tag: 'cosplay' },
  { id: 9,  title: '水彩风格',          date: '2026-04-22', cat: 'art',     color: 'ffd1ff,e5c1ff', tag: '艺术' },
  { id: 10, title: '奶龙的午睡',       date: '2026-04-20', cat: 'daily',   color: '89f7fe,66a6ff', tag: '日常' },
  { id: 11, title: '圣诞奶龙',          date: '2025-12-25', cat: 'festival',color: 'f5f7fa,c3cfe2', tag: '节日' },
  { id: 12, title: '奶龙宇航员',       date: '2026-04-15', cat: 'cosplay', color: '4facfe,00f2fe', tag: 'cosplay' },
  { id: 13, title: '花丛中的奶龙',     date: '2026-04-10', cat: 'daily',   color: 'ff9a9e,fad0c4', tag: '日常' },
  { id: 14, title: '奶龙吃西瓜',       date: '2026-04-05', cat: 'daily',   color: 'fa709a,fee140', tag: '日常' },
  { id: 15, title: '兔耳奶龙',          date: '2026-03-28', cat: 'cosplay', color: 'fccb90,d57eeb', tag: 'cosplay' },
  { id: 16, title: '极简线条奶龙',     date: '2026-03-20', cat: 'art',     color: 'e0c3fc,8ec5fc', tag: '艺术' },
];

const itemsPerPage = 8;
let currentFilter = 'all';
let visibleCount = itemsPerPage;
let currentLightboxIndex = -1;
let filteredData = [...galleryData];

// ===== 生成占位图 URL =====
function getPlaceholderUrl(item, w = 400, h = 400) {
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
            src="${getPlaceholderUrl(item)}"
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
  document.getElementById('lightboxImg').src = getPlaceholderUrl(item, 800, 800);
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
  document.getElementById('lightboxImg').src = getPlaceholderUrl(item, 800, 800);
  document.getElementById('lightboxCaption').textContent = `${item.title} — ${item.date}`;
}

function nextLightbox() {
  if (filteredData.length === 0) return;
  currentLightboxIndex = (currentLightboxIndex + 1) % filteredData.length;
  const item = filteredData[currentLightboxIndex];
  document.getElementById('lightboxImg').src = getPlaceholderUrl(item, 800, 800);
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
