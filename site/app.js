const app = document.querySelector('#app');
const toast = document.querySelector('#toast');
const storageKey = 'cloudatlas-progress-v1';
const icons = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>',
  bookmark: '<path d="M6 3h12v18l-6-4-6 4z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  back: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  layers: '<path d="m12 2 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 17l9 5 9-5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  spark: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3ZM19 16l.7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z"/>',
};
const icon = (name, size = 20) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
const escape = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const normalize = (value) => value.toLocaleLowerCase('vi').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
let data;
let progress = { completed: [], saved: [], last: null };
let query = '';
let view = 'overview';
let courseId = 'sap';
let selectedChapter = 'all';
let currentLesson = null;
let renderVersion = 0;
let noticeTimer;

function notify(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => toast.classList.remove('show'), 3500);
}
function persist() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
  } catch {
    notify('Không thể lưu tiến độ trên trình duyệt này.');
  }
}
function readProgress() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || 'null');
    if (stored && Array.isArray(stored.completed) && Array.isArray(stored.saved)) progress = stored;
  } catch {
    notify('Không thể đọc tiến độ đã lưu trên trình duyệt này.');
  }
}
const course = () => data.courses.find((item) => item.id === courseId);
const lessonById = (id) => data.lessons.find((item) => item.id === id);
const chapterById = (item) => data.courses.find((c) => c.id === item.course)?.chapters.find((chapter) => chapter.id === item.chapter);
const courseLessons = (id) => data.lessons.filter((item) => item.course === id);
const completedCount = (items) => items.filter((item) => progress.completed.includes(item.id)).length;
const percent = (items) => items.length ? Math.round(completedCount(items) / items.length * 100) : 0;
const cleanChapter = (title) => title.replace(/^(Phần|Chương)\s+\d+\s*[–-]\s*/, '').replace(/^Domain \d+:\s*/, '');

function sidebar() {
  const active = (name) => view === name ? 'active' : '';
  return `<aside class="sidebar">
    <a class="brand" href="#overview" aria-label="CloudAtlas - Trang chủ"><span class="brand-mark"><span></span><span></span><span></span></span><span>cloud<span class="brand-light">atlas</span><small>YOUR AWS STUDY SPACE</small></span></a>
    <div class="side-label">KHÔNG GIAN HỌC TẬP</div>
    <nav class="side-nav" aria-label="Điều hướng chính">
      <a href="#overview" class="${active('overview')}">${icon('grid')}<span>Tổng quan</span></a>
      <a href="#course/${courseId}" class="${active('course')}">${icon('book')}<span>Khóa học của tôi</span></a>
      <a href="#saved" class="${active('saved')}">${icon('bookmark')}<span>Đã lưu</span><span class="nav-count">${progress.saved.length}</span></a>
    </nav>
    <div class="side-label course-label">LỘ TRÌNH CỦA BẠN</div>
    <div class="side-courses">${data.courses.map((c) => `<a href="#course/${c.id}" class="side-course"><span class="course-dot ${c.color}"></span><span>${escape(c.code)}<small>${escape(c.name)}</small></span>${icon('arrow', 15)}</a>`).join('')}</div>
    <div class="side-bottom"><div class="side-bottom-icon">${icon('spark', 18)}</div><div><strong>Mỗi ngày một chút.</strong><p>Kiến thức lớn bắt đầu từ những bước nhỏ.</p></div></div>
  </aside>`;
}
function topbar() {
  return `<header class="topbar"><div class="mobile-brand"><span class="mobile-mark">✦</span> cloudatlas</div><div class="top-title">HỌC TẬP <span>/</span> <b>${view === 'overview' ? 'Tổng quan' : view === 'saved' ? 'Đã lưu' : 'Khóa học'}</b></div><div class="top-right"><span class="status-dot"></span><span>Không gian học tập cá nhân</span><div class="avatar">A</div></div></header>`;
}
function shell(content) {
  app.innerHTML = `${sidebar()}<div class="main-shell">${topbar()}<main class="page">${content}</main><footer>Được tạo cho hành trình chinh phục AWS <span>✦</span> Học theo cách của bạn</footer></div>`;
}
function courseCard(c, index) {
  const items = courseLessons(c.id);
  const pct = percent(items);
  return `<a class="course-card ${c.color}" href="#course/${c.id}">
    <div class="card-top"><span class="card-icon">${icon(index === 0 ? 'layers' : 'spark', 23)}</span><span class="card-arrow">${icon('arrow', 19)}</span></div>
    <div class="course-code">${escape(c.code)} <span>•</span> PROFESSIONAL</div>
    <h3>${escape(c.name)}</h3><p>${index === 0 ? 'Thiết kế kiến trúc vững vàng, sẵn sàng cho mọi quy mô.' : 'Làm chủ tự động hóa, vận hành và triển khai trên AWS.'}</p>
    <div class="course-meta"><span>${c.chapters.length} chủ đề</span><span class="meta-separator"></span><span>${items.length} bài học</span></div>
    <div class="card-progress"><div><span>Tiến độ học tập</span><strong>${pct}%</strong></div><div class="progress-track"><span style="width:${pct}%"></span></div></div>
  </a>`;
}
function overview() {
  const last = lessonById(progress.last);
  const done = completedCount(data.lessons);
  shell(`<div class="eyebrow"><span></span> KHÔNG GIAN CỦA BẠN</div>
    <div class="heading-row"><div><h1>Chào mừng trở lại <span class="wave">✦</span></h1><p class="subtitle">Một chút mỗi ngày, tiến gần hơn đến chứng chỉ AWS.</p></div><div class="date-pill">${icon('clock', 16)} Cùng bắt đầu nhé</div></div>
    <section class="hero"><div class="hero-copy"><div class="hero-kicker"><span>✳</span> HÀNH TRÌNH CỦA BẠN</div><h2>Kiến thức vững vàng.<br><em>Tự tin chinh phục.</em></h2><p>Tất cả tài liệu ôn tập AWS Professional của bạn, gói gọn trong một không gian.</p><a class="hero-button" href="${last ? `#lesson/${last.id}` : '#course/sap'}">${last ? 'Tiếp tục bài học' : 'Bắt đầu học'} ${icon('arrow', 17)}</a></div>
      <div class="hero-art" aria-hidden="true"><div class="orbit orbit-one"></div><div class="orbit orbit-two"></div><div class="art-spark a">✦</div><div class="art-spark b">✳</div><div class="cloud-shape"><span>aws</span><i></i></div><div class="art-badge"><span>✓</span><div>KEEP LEARNING<small>One step at a time</small></div></div></div>
    </section>
    <div class="stats"><div class="stat"><span class="stat-icon blue-bg">${icon('book')}</span><div><strong>${data.courses.length}</strong><small>Khóa học</small></div></div><div class="stat"><span class="stat-icon purple-bg">${icon('layers')}</span><div><strong>${data.lessons.length}</strong><small>Bài học</small></div></div><div class="stat"><span class="stat-icon green-bg">${icon('check')}</span><div><strong>${done}</strong><small>Đã hoàn thành</small></div></div><div class="stat"><span class="stat-icon orange-bg">${icon('bookmark')}</span><div><strong>${progress.saved.length}</strong><small>Bài học đã lưu</small></div></div></div>
    <section class="section"><div class="section-heading"><div><div class="overline">CHỌN LỘ TRÌNH CỦA BẠN</div><h2>Khóa học của tôi <span>↗</span></h2><p>Chọn một lộ trình và tiếp tục hành trình học tập.</p></div><span class="section-count">02 LỘ TRÌNH</span></div><div class="course-grid">${data.courses.map(courseCard).join('')}</div></section>
    <div class="note"><span>${icon('spark', 20)}</span><div><strong>Học theo nhịp độ của riêng bạn</strong><p>Tiến độ và bài học đã lưu được ghi nhớ trên trình duyệt này.</p></div><span class="note-end">KEEP GROWING ✳</span></div>`);
}
function searchBox() {
  return `<label class="search-box">${icon('search', 20)}<input id="search" type="search" value="${escape(query)}" placeholder="Tìm bài học, dịch vụ hoặc nội dung..." aria-label="Tìm kiếm bài học"><kbd>⌘ K</kbd></label>`;
}
function lessonRow(item) {
  const done = progress.completed.includes(item.id);
  const saved = progress.saved.includes(item.id);
  return `<div class="lesson-row"><a href="#lesson/${item.id}" class="lesson-main"><span class="lesson-number ${done ? 'done' : ''}">${done ? icon('check', 16) : icon('book', 17)}</span><span class="lesson-info"><strong>${escape(item.title)}</strong><small>${escape(cleanChapter(chapterById(item)?.title || ''))} <span>·</span> ${item.slides} slide${done ? ' <span>·</span> Đã hoàn thành' : ''}</small></span>${icon('arrow', 17)}</a><button class="save-button ${saved ? 'is-saved' : ''}" data-save="${item.id}" aria-label="${saved ? 'Bỏ lưu' : 'Lưu'} ${escape(item.title)}" title="${saved ? 'Bỏ lưu' : 'Lưu bài học'}">${icon('bookmark', 18)}</button></div>`;
}
function courseView() {
  const c = course();
  const lessons = courseLessons(c.id);
  const needle = normalize(query.trim());
  const filtered = lessons.filter((item) => (selectedChapter === 'all' || item.chapter === selectedChapter) && (!needle || normalize(`${item.title} ${item.text}`).includes(needle)));
  shell(`<a href="#overview" class="back-link">${icon('back', 16)} Tất cả lộ trình</a>
    <div class="course-heading"><div><div class="eyebrow"><span></span> ${escape(c.code)} · PROFESSIONAL</div><h1>${escape(c.name)}</h1><p class="subtitle">Khám phá tài liệu, ghi nhớ kiến thức và theo dõi tiến độ của bạn.</p></div><div class="course-progress-summary"><strong>${percent(lessons)}%</strong><span>HOÀN THÀNH</span><small>${completedCount(lessons)} / ${lessons.length} bài học</small></div></div>
    <div class="course-layout"><aside class="chapter-panel"><div class="panel-title">NỘI DUNG KHÓA HỌC <span>${c.chapters.length}</span></div><button data-chapter="all" class="chapter-button ${selectedChapter === 'all' ? 'selected' : ''}"><span>Tất cả bài học</span><small>${lessons.length}</small></button>${c.chapters.map((chapter) => `<button data-chapter="${chapter.id}" class="chapter-button ${selectedChapter === chapter.id ? 'selected' : ''}"><span>${escape(cleanChapter(chapter.title))}</span><small>${chapter.lessons}</small></button>`).join('')}</aside>
    <div class="lessons-panel">${searchBox()}<div class="list-heading"><div><div class="overline">THƯ VIỆN KIẾN THỨC</div><h2>${selectedChapter === 'all' ? 'Tất cả bài học' : escape(cleanChapter(c.chapters.find((ch) => ch.id === selectedChapter)?.title || ''))}</h2></div><span>${filtered.length} BÀI HỌC</span></div><div id="lesson-list">${filtered.length ? filtered.map(lessonRow).join('') : '<div class="empty">Không tìm thấy bài học phù hợp. Hãy thử từ khóa khác.</div>'}</div></div></div>`);
  bindSearch();
}
function savedView() {
  const items = data.lessons.filter((item) => progress.saved.includes(item.id));
  shell(`<div class="eyebrow"><span></span> THƯ VIỆN CỦA BẠN</div><h1>Bài học đã lưu</h1><p class="subtitle">Những kiến thức bạn muốn quay lại ôn tập.</p><div class="saved-list"><div class="list-heading"><div><div class="overline">DÀNH CHO BẠN</div><h2>Danh sách ôn tập</h2></div><span>${items.length} BÀI HỌC</span></div>${items.length ? items.map(lessonRow).join('') : '<div class="empty">Chưa có bài học nào được lưu. Hãy nhấn biểu tượng đánh dấu ở bài học bạn muốn xem lại.</div>'}</div>`);
}
async function lessonView(id) {
  const item = lessonById(id);
  if (!item) {
    shell('<div class="empty">Không tìm thấy bài học. <a href="#overview">Quay về tổng quan</a>.</div>');
    return;
  }
  currentLesson = item;
  courseId = item.course;
  progress.last = item.id;
  persist();
  const version = ++renderVersion;
  const list = courseLessons(item.course);
  const pos = list.findIndex((entry) => entry.id === id);
  const previous = list[pos - 1];
  const next = list[pos + 1];
  const done = progress.completed.includes(id);
  const saved = progress.saved.includes(id);
  shell(`<a href="#course/${item.course}" class="back-link">${icon('back', 16)} Quay lại khóa học</a><div class="reader-head"><div class="eyebrow"><span></span> ${escape(course().code)} · ${escape(cleanChapter(chapterById(item).title))}</div><h1>${escape(item.title)}</h1><p class="subtitle">${item.slides} slide <span>·</span> Nội dung từ tài liệu ôn tập</p><div class="reader-actions"><button class="primary-button ${done ? 'completed' : ''}" data-complete="${id}">${icon('check', 17)} ${done ? 'Đã hoàn thành' : 'Đánh dấu hoàn thành'}</button><button class="secondary-button ${saved ? 'is-saved' : ''}" data-save="${id}">${icon('bookmark', 17)} ${saved ? 'Đã lưu' : 'Lưu bài học'}</button></div></div><article class="reader" id="reader"><div class="loading">Đang tải bài học...</div></article><div class="reader-nav">${previous ? `<a href="#lesson/${previous.id}">${icon('back', 17)} <span><small>BÀI TRƯỚC</small>${escape(previous.title)}</span></a>` : '<span></span>'}${next ? `<a class="next" href="#lesson/${next.id}"><span><small>BÀI TIẾP THEO</small>${escape(next.title)}</span>${icon('arrow', 17)}</a>` : ''}</div>`);
  try {
    const response = await fetch(`/data/lessons/${encodeURIComponent(id)}.json`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const content = await response.json();
    if (version !== renderVersion) return;
    document.querySelector('#reader').innerHTML = content.html;
    document.querySelectorAll('#reader img').forEach((img) => { img.loading = 'lazy'; });
  } catch (error) {
    if (version === renderVersion) document.querySelector('#reader').innerHTML = '<div class="empty">Không thể tải bài học. Vui lòng tải lại trang và thử lại.</div>';
    console.error('Unable to load lesson:', error);
  }
}
function bindSearch() {
  const input = document.querySelector('#search');
  input?.addEventListener('input', (event) => {
    query = event.target.value;
    const caret = event.target.selectionStart;
    courseView();
    const replacement = document.querySelector('#search');
    replacement.focus();
    replacement.setSelectionRange(caret, caret);
  });
}
function render() {
  renderVersion++;
  currentLesson = null;
  const parts = location.hash.slice(1).split('/');
  view = ['course', 'saved', 'lesson'].includes(parts[0]) ? parts[0] : 'overview';
  if (view === 'course') {
    if (data.courses.some((item) => item.id === parts[1])) courseId = parts[1];
    courseView();
  } else if (view === 'saved') savedView();
  else if (view === 'lesson') lessonView(parts[1]);
  else overview();
}
app.addEventListener('click', (event) => {
  const chapterButton = event.target.closest('[data-chapter]');
  const saveButton = event.target.closest('[data-save]');
  const completeButton = event.target.closest('[data-complete]');
  if (chapterButton) {
    selectedChapter = chapterButton.dataset.chapter;
    courseView();
  } else if (saveButton) {
    const id = saveButton.dataset.save;
    const saved = progress.saved.includes(id);
    progress.saved = saved ? progress.saved.filter((item) => item !== id) : [...progress.saved, id];
    persist();
    render();
    notify(saved ? 'Đã bỏ lưu bài học.' : 'Đã lưu bài học để ôn tập.');
  } else if (completeButton) {
    const id = completeButton.dataset.complete;
    const done = progress.completed.includes(id);
    progress.completed = done ? progress.completed.filter((item) => item !== id) : [...progress.completed, id];
    persist();
    render();
    notify(done ? 'Đã bỏ đánh dấu hoàn thành.' : 'Tuyệt vời! Đã hoàn thành bài học.');
  }
});
window.addEventListener('hashchange', () => {
  if (!location.hash.startsWith('#course/') || location.hash !== `#course/${courseId}`) selectedChapter = 'all';
  query = '';
  render();
  window.scrollTo(0, 0);
});
window.addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    const input = document.querySelector('#search');
    if (input) { event.preventDefault(); input.focus(); }
  }
});
try {
  const response = await fetch('/data/index.json');
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  data = await response.json();
  readProgress();
  render();
} catch (error) {
  console.error('Unable to load study data:', error);
  app.innerHTML = '<div class="loading">Không thể tải dữ liệu học tập. Vui lòng tải lại trang hoặc kiểm tra bước build.</div>';
}
