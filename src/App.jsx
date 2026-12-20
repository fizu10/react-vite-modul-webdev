import { useState } from "react";

const modules = [
  {
    id: 1,
    week: "Minggu 1",
    title: "HTML Semantik & Aksesibilitas",
    icon: "⟨/⟩",
    color: "#FF6B35",
    objective: "Memahami elemen semantik HTML5 dan prinsip aksesibilitas web",
    topics: [
      "Elemen semantik: <article>, <section>, <aside>, <nav>, <header>, <footer>",
      "Atribut ARIA dan aksesibilitas",
      "SEO-friendly markup",
      "Form HTML5 lanjutan: validasi bawaan, tipe input baru",
    ],
    theory: `HTML Semantik bukan sekadar membuat halaman tampil benar — ini tentang memberi MAKNA pada konten. Browser, screen reader, dan mesin pencari semua bergantung pada struktur semantik yang tepat.

**Mengapa Semantik Penting?**
- ♿ Aksesibilitas: screen reader dapat menavigasi konten dengan benar
- 🔍 SEO: mesin pencari memahami hierarki konten
- 🛠️ Maintainability: kode lebih mudah dibaca dan dikelola

**Contoh: Non-Semantik vs Semantik**

❌ Buruk:
<div class="header"><div class="nav">...</div></div>
<div class="content"><div class="sidebar">...</div></div>

✅ Baik:
<header><nav>...</nav></header>
<main><aside>...</aside></main>`,
    exercises: [
      {
        id: "1a",
        title: "Latihan 1.1 — Restrukturisasi Markup",
        difficulty: "Mudah",
        desc: "Ubah markup div-soup berikut menjadi HTML semantik yang tepat. Identifikasi minimal 5 elemen semantik yang bisa digunakan.",
        code: `<!-- Ubah ini menjadi HTML semantik! -->
<div class="page">
  <div class="top-bar">
    <div class="logo">MyBlog</div>
    <div class="links">
      <a href="/">Home</a>
      <a href="/about">About</a>
    </div>
  </div>
  <div class="main-area">
    <div class="post">
      <div class="post-title">Belajar Web Dev</div>
      <div class="post-content">Konten artikel...</div>
    </div>
    <div class="sidebar">
      <div class="widget">Tags populer...</div>
    </div>
  </div>
  <div class="bottom">© 2025 MyBlog</div>
</div>`,
        hint: "Gunakan: <header>, <nav>, <main>, <article>, <aside>, <footer>",
        answer: `<body>
  <header>
    <h1>MyBlog</h1>
    <nav>
      <a href="/">Home</a>
      <a href="/about">About</a>
    </nav>
  </header>
  <main>
    <article>
      <h2>Belajar Web Dev</h2>
      <p>Konten artikel...</p>
    </article>
    <aside>
      <section>Tags populer...</section>
    </aside>
  </main>
  <footer>© 2025 MyBlog</footer>
</body>`,
      },
      {
        id: "1b",
        title: "Latihan 1.2 — Form HTML5 Lanjutan",
        difficulty: "Menengah",
        desc: "Buat form registrasi dengan validasi bawaan HTML5. Gunakan tipe input yang tepat dan atribut validasi.",
        code: `<!-- Buat form registrasi dengan:
- Input nama (required, min 3 karakter)
- Input email (format email)
- Input password (min 8 karakter)  
- Input tanggal lahir (max: hari ini)
- Dropdown pilihan jurusan
- Tombol submit
Tambahkan atribut ARIA yang sesuai! -->`,
        hint: "Gunakan: type='email', type='date', minlength, required, aria-label, aria-describedby",
        answer: `<form>
  <div>
    <label for="name">Nama Lengkap</label>
    <input type="text" id="name" name="name" 
           required minlength="3" 
           aria-describedby="name-hint">
    <span id="name-hint">Min. 3 karakter</span>
  </div>
  <div>
    <label for="email">Email</label>
    <input type="email" id="email" name="email" required>
  </div>
  <div>
    <label for="password">Password</label>
    <input type="password" id="password" 
           name="password" minlength="8" required
           aria-describedby="pw-hint">
    <span id="pw-hint">Min. 8 karakter</span>
  </div>
  <div>
    <label for="dob">Tanggal Lahir</label>
    <input type="date" id="dob" 
           max="2025-03-11" required>
  </div>
  <div>
    <label for="major">Jurusan</label>
    <select id="major" name="major" required>
      <option value="">Pilih jurusan</option>
      <option value="ti">Teknik Informatika</option>
      <option value="si">Sistem Informasi</option>
    </select>
  </div>
  <button type="submit">Daftar</button>
</form>`,
      },
    ],
    quiz: [
      { q: "Elemen mana yang paling tepat untuk konten utama halaman?", opts: ["<div id='main'>", "<section>", "<main>", "<content>"], ans: 2 },
      { q: "Atribut ARIA mana yang mendeskripsikan elemen untuk screen reader?", opts: ["aria-hidden", "aria-label", "aria-role", "aria-type"], ans: 1 },
      { q: "Elemen semantik yang tepat untuk artikel berita mandiri adalah?", opts: ["<section>", "<div>", "<article>", "<aside>"], ans: 2 },
    ],
  },
  {
    id: 2,
    week: "Minggu 2",
    title: "CSS Lanjutan: Flexbox, Grid & Animasi",
    icon: "✦",
    color: "#7C3AED",
    objective: "Menguasai layout modern CSS dan membuat animasi yang halus",
    topics: [
      "CSS Grid: template areas, auto-fit, minmax",
      "Flexbox lanjutan: alignment, ordering, wrapping",
      "CSS Custom Properties (Variables)",
      "Animasi & Transisi: keyframes, transition, transform",
    ],
    theory: `CSS modern memberi kita kekuatan layout yang luar biasa. Grid dan Flexbox bukan saingan — mereka PARTNER yang berbeda peran.

**Kapan pakai Flexbox vs Grid?**
- Flexbox → 1 dimensi (baris ATAU kolom), komponen kecil
- Grid → 2 dimensi (baris DAN kolom), layout halaman besar

**CSS Grid Template Areas — Sangat Powerful:**
.layout {
  display: grid;
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
}

**CSS Variables — Tema Dinamis:**
:root { --color-primary: #7C3AED; }
.btn { background: var(--color-primary); }`,
    exercises: [
      {
        id: "2a",
        title: "Latihan 2.1 — Holy Grail Layout",
        difficulty: "Menengah",
        desc: "Buat 'Holy Grail Layout' klasik menggunakan CSS Grid: header, footer, main content, left sidebar, dan right sidebar.",
        code: `/* Buat layout ini dengan CSS Grid:
┌─────────────────────┐
│       HEADER        │
├──────┬───────┬──────┤
│ NAV  │ MAIN  │ASIDE │
├──────┴───────┴──────┤
│       FOOTER        │
└─────────────────────┘
Syarat:
- NAV: 200px, ASIDE: 200px, MAIN: sisanya
- Gunakan grid-template-areas
- Responsive: mobile = 1 kolom */`,
        hint: "Gunakan grid-template-columns: 200px 1fr 200px dan media query untuk mobile",
        answer: `.container {
  display: grid;
  grid-template-columns: 200px 1fr 200px;
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    "header header header"
    "nav    main   aside"
    "footer footer footer";
  min-height: 100vh;
}
header { grid-area: header; }
nav    { grid-area: nav; }
main   { grid-area: main; }
aside  { grid-area: aside; }
footer { grid-area: footer; }

@media (max-width: 768px) {
  .container {
    grid-template-columns: 1fr;
    grid-template-areas:
      "header"
      "nav"
      "main"
      "aside"
      "footer";
  }
}`,
      },
      {
        id: "2b",
        title: "Latihan 2.2 — Animasi Kartu Interaktif",
        difficulty: "Menengah",
        desc: "Buat kartu produk dengan efek hover yang menarik menggunakan CSS transition dan transform.",
        code: `/* Buat .card dengan:
- Hover: naik 8px + shadow lebih dalam
- Gambar: zoom 1.05x saat hover
- Button: background berubah smooth
- Gunakan CSS variables untuk warna
- Durasi transisi: 0.3s ease */`,
        hint: "Gunakan transform: translateY(-8px), box-shadow, overflow: hidden pada container gambar",
        answer: `:root {
  --shadow-sm: 0 2px 8px rgba(0,0,0,0.1);
  --shadow-lg: 0 12px 32px rgba(0,0,0,0.2);
  --primary: #7C3AED;
}
.card {
  transform: translateY(0);
  box-shadow: var(--shadow-sm);
  transition: transform 0.3s ease, 
              box-shadow 0.3s ease;
  overflow: hidden;
}
.card:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-lg);
}
.card img {
  transition: transform 0.3s ease;
}
.card:hover img {
  transform: scale(1.05);
}
.card .btn {
  background: var(--primary);
  transition: background 0.3s ease;
}
.card:hover .btn {
  background: #5B21B6;
}`,
      },
    ],
    quiz: [
      { q: "Property CSS Grid mana yang mendefinisikan nama area layout?", opts: ["grid-layout", "grid-template-areas", "grid-area-name", "grid-zones"], ans: 1 },
      { q: "Untuk membuat kolom yang otomatis menyesuaikan container, gunakan:", opts: ["auto-fill dengan fixed px", "auto-fit dengan minmax()", "flex-wrap: wrap", "grid-auto-columns"], ans: 1 },
      { q: "CSS Variable dideklarasikan menggunakan:", opts: ["$variable: value", "--variable: value", "@variable: value", "#variable: value"], ans: 1 },
    ],
  },
  {
    id: 3,
    week: "Minggu 3",
    title: "JavaScript Modern: ES6+ & DOM",
    icon: "{ }",
    color: "#059669",
    objective: "Menguasai fitur ES6+ dan manipulasi DOM yang efisien",
    topics: [
      "Destructuring, Spread/Rest operator",
      "Arrow functions, Template literals",
      "Promises, async/await, Fetch API",
      "DOM: querySelector, event delegation, classList",
    ],
    theory: `JavaScript modern (ES6+) membuat kode lebih EKSPRESIF dan RINGKAS. Ini bukan sekadar sintaks baru — ini cara berpikir baru.

**Destructuring — Ambil yang Kamu Butuhkan:**
const { name, age } = user;
const [first, ...rest] = array;

**Async/Await — Asinkron yang Mudah Dibaca:**
// Dulu (Promise chain):
fetch(url).then(r => r.json()).then(data => ...)
// Sekarang:
const res = await fetch(url);
const data = await res.json();

**Event Delegation — Satu Listener untuk Banyak:**
// Daripada pasang listener di setiap item:
list.addEventListener('click', (e) => {
  if (e.target.matches('.item')) { ... }
});`,
    exercises: [
      {
        id: "3a",
        title: "Latihan 3.1 — Refaktor ke ES6+",
        difficulty: "Mudah",
        desc: "Ubah kode JavaScript lama (ES5) berikut menjadi ES6+ yang modern dan bersih.",
        code: `// Refaktor kode berikut ke ES6+!
var students = [
  {name: 'Andi', grade: 85, major: 'TI'},
  {name: 'Budi', grade: 72, major: 'SI'},
  {name: 'Cici', grade: 91, major: 'TI'}
];

// 1. Filter mahasiswa TI dengan nilai > 80
var tiStudents = students.filter(function(s) {
  return s.major === 'TI' && s.grade > 80;
});

// 2. Ambil hanya nama mereka
var names = tiStudents.map(function(s) {
  return s.name;
});

// 3. Buat pesan sambutan
var greeting = 'Mahasiswa terpilih: ' + names.join(', ');
console.log(greeting);`,
        hint: "Gunakan: arrow functions, destructuring, template literals, const/let",
        answer: `const students = [
  { name: 'Andi', grade: 85, major: 'TI' },
  { name: 'Budi', grade: 72, major: 'SI' },
  { name: 'Cici', grade: 91, major: 'TI' }
];

// 1. Filter + destructuring
const tiStudents = students.filter(
  ({ major, grade }) => major === 'TI' && grade > 80
);

// 2. Map dengan destructuring
const names = tiStudents.map(({ name }) => name);

// 3. Template literal
const greeting = \`Mahasiswa terpilih: \${names.join(', ')}\`;
console.log(greeting);`,
      },
      {
        id: "3b",
        title: "Latihan 3.2 — Fetch API & Async/Await",
        difficulty: "Menengah",
        desc: "Buat fungsi yang mengambil data dari API publik dan menampilkannya ke DOM dengan error handling yang proper.",
        code: `// Selesaikan fungsi ini!
// API: https://jsonplaceholder.typicode.com/users

async function loadUsers() {
  const container = document.getElementById('users');
  
  // TODO: Tampilkan loading state
  
  // TODO: Fetch data dari API
  // URL: https://jsonplaceholder.typicode.com/users
  
  // TODO: Handle error (try/catch)
  
  // TODO: Render setiap user sebagai kartu:
  // <div class="user-card">
  //   <h3>{name}</h3>
  //   <p>📧 {email}</p>
  //   <p>🏢 {company.name}</p>
  // </div>
}

loadUsers();`,
        hint: "Gunakan try/catch, await fetch(), await response.json(), dan template literals untuk render",
        answer: `async function loadUsers() {
  const container = document.getElementById('users');
  container.innerHTML = '<p>Memuat data...</p>';
  
  try {
    const response = await fetch(
      'https://jsonplaceholder.typicode.com/users'
    );
    if (!response.ok) throw new Error('Gagal memuat data');
    
    const users = await response.json();
    
    container.innerHTML = users.map(({ name, email, company }) => 
      \`<div class="user-card">
        <h3>\${name}</h3>
        <p>📧 \${email}</p>
        <p>🏢 \${company.name}</p>
      </div>\`
    ).join('');
    
  } catch (error) {
    container.innerHTML = 
      \`<p class="error">Error: \${error.message}</p>\`;
  }
}`,
      },
    ],
    quiz: [
      { q: "Cara yang tepat untuk destructuring array adalah?", opts: ["const {a, b} = arr", "const [a, b] = arr", "const (a, b) = arr", "let a, b = arr"], ans: 1 },
      { q: "Keyword apa yang digunakan bersama async untuk menunggu Promise?", opts: ["wait", "pause", "await", "hold"], ans: 2 },
      { q: "Event delegation bekerja dengan memanfaatkan?", opts: ["Event capturing", "Event bubbling", "Event binding", "Event polling"], ans: 1 },
    ],
  },
  {
    id: 4,
    week: "Minggu 4",
    title: "Proyek Akhir: Mini Web App",
    icon: "◈",
    color: "#DC2626",
    objective: "Mengintegrasikan HTML, CSS, JS dalam aplikasi web nyata",
    topics: [
      "Arsitektur proyek: struktur folder & file",
      "Responsive design: mobile-first approach",
      "State management sederhana dengan JS",
      "Deployment: GitHub Pages / Netlify",
    ],
    theory: `Ini saatnya menggabungkan semua yang telah dipelajari! Proyek akhir akan menguji kemampuan HTML semantik, CSS layout, dan JavaScript interaktif secara bersamaan.

**Prinsip Proyek yang Baik:**
📁 Struktur folder yang rapi
🎯 Satu tanggung jawab per fungsi
♻️ DRY (Don't Repeat Yourself)
📱 Mobile-first, lalu desktop

**Tech Stack yang Digunakan:**
- HTML5 Semantik
- CSS Grid + Flexbox + Variables
- Vanilla JS ES6+
- Local Storage untuk persistensi`,
    exercises: [
      {
        id: "4a",
        title: "Proyek Akhir — Task Manager App",
        difficulty: "Lanjutan",
        desc: "Buat aplikasi Task Manager lengkap dengan fitur: tambah/hapus/edit task, filter by status, dan simpan ke localStorage.",
        code: `/* SPESIFIKASI PROYEK:

📋 Fitur Wajib:
✅ Tambah task baru (input + tombol)
✅ Tandai task selesai (checkbox/klik)
✅ Hapus task individual
✅ Filter: Semua / Aktif / Selesai
✅ Counter: "X dari Y task selesai"
✅ Simpan ke localStorage
✅ Responsive (mobile + desktop)

🎨 UI Requirements:
- Gunakan CSS Grid/Flexbox untuk layout
- Animasi saat task ditambah/dihapus
- Empty state saat tidak ada task
- Warna berbeda untuk task aktif vs selesai

🏗️ Struktur File:
index.html
style.css  
app.js

Nilai akan dinilai berdasarkan:
- Fungsionalitas (40%)
- Kualitas kode (30%)
- Desain UI (20%)
- Aksesibilitas (10%) */`,
        hint: "Mulai dari data model: array of {id, text, completed}. Gunakan .map() untuk render dan localStorage.setItem() untuk persistensi.",
        answer: `// app.js — Solusi referensi
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let filter = 'all';

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function addTask(text) {
  tasks.push({ id: Date.now(), text, completed: false });
  saveTasks(); render();
}

function toggleTask(id) {
  tasks = tasks.map(t => 
    t.id === id ? {...t, completed: !t.completed} : t
  );
  saveTasks(); render();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks(); render();
}

function getFiltered() {
  if (filter === 'active') return tasks.filter(t => !t.completed);
  if (filter === 'done') return tasks.filter(t => t.completed);
  return tasks;
}

function render() {
  const filtered = getFiltered();
  const done = tasks.filter(t => t.completed).length;
  document.getElementById('counter').textContent = 
    \`\${done} dari \${tasks.length} task selesai\`;
  
  document.getElementById('list').innerHTML = 
    filtered.length === 0 
      ? '<p class="empty">Tidak ada task 🎉</p>'
      : filtered.map(({ id, text, completed }) => \`
          <div class="task \${completed ? 'done' : ''}">
            <input type="checkbox" \${completed ? 'checked' : ''}
              onchange="toggleTask(\${id})">
            <span>\${text}</span>
            <button onclick="deleteTask(\${id})">✕</button>
          </div>\`
        ).join('');
}
render();`,
      },
    ],
    quiz: [
      { q: "Mobile-first berarti menulis CSS untuk?", opts: ["Desktop dulu lalu mobile", "Mobile dulu lalu desktop", "Keduanya bersamaan", "Hanya mobile"], ans: 1 },
      { q: "localStorage.getItem() mengembalikan data dalam format?", opts: ["Object JavaScript", "Array", "String JSON", "Number"], ans: 2 },
      { q: "Pendekatan DRY dalam programming berarti?", opts: ["Jangan ulangi kode yang sama", "Debug kode berulang", "Tulis kode cepat", "Hapus kode lama"], ans: 0 },
    ],
  },
];

const difficultyColor = { "Mudah": "#059669", "Menengah": "#D97706", "Lanjutan": "#DC2626" };

export default function WebDevModule() {
  const [activeModule, setActiveModule] = useState(0);
  const [activeTab, setActiveTab] = useState("materi");
  const [expandedEx, setExpandedEx] = useState(null);
  const [showAnswer, setShowAnswer] = useState({});
  const [showHint, setShowHint] = useState({});
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [completedModules, setCompletedModules] = useState([]);
  const [completedExercises, setCompletedExercises] = useState([]);

  const mod = modules[activeModule];

  const toggleExercise = (id) => setExpandedEx(expandedEx === id ? null : id);

  const handleQuizAnswer = (qi, oi) => {
    if (!quizSubmitted) setQuizAnswers(prev => ({ ...prev, [qi]: oi }));
  };

  const submitQuiz = () => {
    setQuizSubmitted(true);
    const allCorrect = mod.quiz.every((q, i) => quizAnswers[i] === q.ans);
    if (allCorrect && !completedModules.includes(mod.id)) {
      setCompletedModules(prev => [...prev, mod.id]);
    }
  };

  const resetQuiz = () => { setQuizAnswers({}); setQuizSubmitted(false); };

  const quizScore = quizSubmitted
    ? mod.quiz.filter((q, i) => quizAnswers[i] === q.ans).length
    : 0;

  const overallProgress = Math.round((completedModules.length / modules.length) * 100);

  return (
    <div style={{ fontFamily: "'Georgia', 'Times New Roman', serif", background: "#0A0A0F", minHeight: "100vh", color: "#E8E6F0" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Mono:ital,wght@0,400;0,700;1,400&family=Sora:wght@300;400;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #0A0A0F; }
        .sora { font-family: 'Sora', sans-serif; }
        .mono { font-family: 'Space Mono', monospace; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #1a1a2e; }
        ::-webkit-scrollbar-thumb { background: #7C3AED; border-radius: 2px; }
        .mod-btn { transition: all 0.2s; }
        .mod-btn:hover { transform: translateX(4px); }
        .tab-btn { transition: all 0.2s; cursor: pointer; border: none; }
        .tab-btn:hover { opacity: 0.8; }
        .ex-header { cursor: pointer; transition: background 0.2s; }
        .ex-header:hover { opacity: 0.9; }
        .quiz-opt { cursor: pointer; transition: all 0.2s; border: 1.5px solid transparent; }
        .quiz-opt:hover { border-color: #7C3AED; }
        pre { white-space: pre-wrap; word-break: break-all; }
        .badge { font-family: 'Space Mono', monospace; font-size: 11px; padding: 2px 8px; border-radius: 4px; font-weight: 700; }
        .shine { position: relative; overflow: hidden; }
        .shine::after { content:''; position:absolute; top:0; left:-100%; width:60%; height:100%; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.04), transparent); animation: shine 3s infinite; }
        @keyframes shine { 0%{left:-100%} 100%{left:200%} }
      `}</style>

      {/* Header */}
      <div className="shine" style={{ background: "linear-gradient(135deg, #0D0D1A 0%, #1a0a2e 100%)", borderBottom: "1px solid #2a2a4a", padding: "24px 32px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div className="mono" style={{ color: "#7C3AED", fontSize: 11, letterSpacing: 4, marginBottom: 6 }}>MODUL PEMBELAJARAN</div>
          <h1 className="sora" style={{ fontSize: "clamp(20px, 4vw, 28px)", fontWeight: 800, color: "#fff", letterSpacing: -1 }}>
            Web Development<span style={{ color: "#FF6B35" }}>.</span>
          </h1>
          <div className="mono" style={{ color: "#888", fontSize: 12, marginTop: 4 }}>HTML · CSS · JavaScript ES6+</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div className="sora" style={{ fontSize: 13, color: "#aaa", marginBottom: 8 }}>Progress Keseluruhan</div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 120, height: 6, background: "#2a2a4a", borderRadius: 3, overflow: "hidden" }}>
              <div style={{ width: `${overallProgress}%`, height: "100%", background: "linear-gradient(90deg, #7C3AED, #FF6B35)", borderRadius: 3, transition: "width 0.5s ease" }} />
            </div>
            <span className="mono" style={{ color: "#FF6B35", fontSize: 14, fontWeight: 700 }}>{overallProgress}%</span>
          </div>
          <div className="mono" style={{ color: "#666", fontSize: 11, marginTop: 4 }}>{completedModules.length}/{modules.length} modul selesai</div>
        </div>
      </div>

      <div style={{ display: "flex", minHeight: "calc(100vh - 100px)" }}>
        {/* Sidebar */}
        <div style={{ width: 260, background: "#0D0D1A", borderRight: "1px solid #1e1e3a", padding: "24px 0", flexShrink: 0 }}>
          <div className="sora" style={{ fontSize: 11, fontWeight: 700, color: "#555", letterSpacing: 3, padding: "0 20px 16px", textTransform: "uppercase" }}>Silabus</div>
          {modules.map((m, i) => (
            <button
              key={m.id}
              className="mod-btn"
              onClick={() => { setActiveModule(i); setActiveTab("materi"); resetQuiz(); setExpandedEx(null); setShowAnswer({}); setShowHint({}); }}
              style={{
                width: "100%", padding: "14px 20px", background: activeModule === i ? `${m.color}18` : "transparent",
                borderLeft: activeModule === i ? `3px solid ${m.color}` : "3px solid transparent",
                cursor: "pointer", textAlign: "left", border: "none", borderLeft: activeModule === i ? `3px solid ${m.color}` : "3px solid transparent",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div className="mono" style={{ fontSize: 10, color: completedModules.includes(m.id) ? m.color : "#555", letterSpacing: 2, marginBottom: 4 }}>
                    {completedModules.includes(m.id) ? "✓ " : ""}{m.week.toUpperCase()}
                  </div>
                  <div className="sora" style={{ fontSize: 13, fontWeight: activeModule === i ? 700 : 400, color: activeModule === i ? "#fff" : "#888", lineHeight: 1.3 }}>{m.title}</div>
                </div>
                <div style={{ fontSize: 18, color: m.color, opacity: activeModule === i ? 1 : 0.4 }} className="mono">{m.icon}</div>
              </div>
            </button>
          ))}

          <div style={{ margin: "24px 20px 0", padding: "16px", background: "#13132a", borderRadius: 8, border: "1px solid #2a2a4a" }}>
            <div className="sora" style={{ fontSize: 11, color: "#666", marginBottom: 8 }}>Latihan Selesai</div>
            <div className="mono" style={{ fontSize: 22, fontWeight: 700, color: "#fff" }}>{completedExercises.length}<span style={{ fontSize: 13, color: "#555" }}>/{modules.reduce((a, m) => a + m.exercises.length, 0)}</span></div>
          </div>
        </div>

        {/* Main Content */}
        <div style={{ flex: 1, overflow: "auto", padding: "32px" }}>
          {/* Module Header */}
          <div style={{ marginBottom: 28, padding: "24px 28px", background: `linear-gradient(135deg, ${mod.color}15 0%, #13132a 100%)`, borderRadius: 12, border: `1px solid ${mod.color}30` }}>
            <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
              <div className="mono" style={{ fontSize: 36, color: mod.color, fontWeight: 700, lineHeight: 1 }}>{mod.icon}</div>
              <div style={{ flex: 1 }}>
                <div className="mono" style={{ fontSize: 11, color: mod.color, letterSpacing: 3, marginBottom: 6 }}>{mod.week.toUpperCase()}</div>
                <h2 className="sora" style={{ fontSize: "clamp(18px, 3vw, 24px)", fontWeight: 800, color: "#fff", marginBottom: 8 }}>{mod.title}</h2>
                <div style={{ fontSize: 13, color: "#aaa", lineHeight: 1.6 }}>🎯 <em>{mod.objective}</em></div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div style={{ display: "flex", gap: 4, marginBottom: 24, background: "#13132a", padding: 4, borderRadius: 8, border: "1px solid #1e1e3a" }}>
            {["materi", "latihan", "kuis"].map((tab) => (
              <button key={tab} className="tab-btn sora" onClick={() => setActiveTab(tab)}
                style={{ flex: 1, padding: "10px 16px", borderRadius: 6, fontSize: 13, fontWeight: 600, fontFamily: "'Sora', sans-serif",
                  background: activeTab === tab ? mod.color : "transparent",
                  color: activeTab === tab ? "#fff" : "#666",
                }}>
                {tab === "materi" ? "📚 Materi" : tab === "latihan" ? "💻 Latihan" : "🧠 Kuis"}
              </button>
            ))}
          </div>

          {/* MATERI TAB */}
          {activeTab === "materi" && (
            <div style={{ display: "grid", gap: 20 }}>
              <div style={{ background: "#13132a", borderRadius: 12, padding: "24px", border: "1px solid #1e1e3a" }}>
                <div className="sora" style={{ fontSize: 13, fontWeight: 700, color: mod.color, marginBottom: 16, letterSpacing: 1, textTransform: "uppercase" }}>Topik yang Dipelajari</div>
                <div style={{ display: "grid", gap: 10 }}>
                  {mod.topics.map((t, i) => (
                    <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: "10px 14px", background: "#0D0D1A", borderRadius: 8, borderLeft: `2px solid ${mod.color}` }}>
                      <span className="mono" style={{ color: mod.color, fontSize: 11, fontWeight: 700, marginTop: 1 }}>{String(i+1).padStart(2,'0')}</span>
                      <span style={{ fontSize: 13, color: "#ccc", lineHeight: 1.5 }}>{t}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ background: "#13132a", borderRadius: 12, padding: "24px", border: "1px solid #1e1e3a" }}>
                <div className="sora" style={{ fontSize: 13, fontWeight: 700, color: mod.color, marginBottom: 16, letterSpacing: 1, textTransform: "uppercase" }}>Penjelasan & Contoh</div>
                <div className="mono" style={{ fontSize: 12.5, lineHeight: 2, color: "#ccc", whiteSpace: "pre-wrap" }}>
                  {mod.theory.split('\n').map((line, i) => {
                    if (line.startsWith('**') && line.endsWith('**')) return <div key={i} className="sora" style={{ fontWeight: 700, color: "#fff", fontSize: 14, margin: "16px 0 6px" }}>{line.replace(/\*\*/g, '')}</div>;
                    if (line.startsWith('//') || line.includes('{') || line.includes('<')) return <div key={i} style={{ background: "#0D0D1A", padding: "6px 12px", margin: "3px 0", borderRadius: 4, color: "#7dd3fc", fontFamily: "'Space Mono', monospace", fontSize: 12 }}>{line}</div>;
                    return <div key={i} style={{ color: line.startsWith('❌') ? '#f87171' : line.startsWith('✅') ? '#86efac' : "#ccc" }}>{line}</div>;
                  })}
                </div>
              </div>
            </div>
          )}

          {/* LATIHAN TAB */}
          {activeTab === "latihan" && (
            <div style={{ display: "grid", gap: 16 }}>
              {mod.exercises.map((ex) => (
                <div key={ex.id} style={{ background: "#13132a", borderRadius: 12, border: `1px solid ${expandedEx === ex.id ? mod.color + "60" : "#1e1e3a"}`, transition: "border-color 0.2s" }}>
                  <div className="ex-header" onClick={() => toggleExercise(ex.id)} style={{ padding: "18px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 6 }}>
                        <span className="badge" style={{ background: `${difficultyColor[ex.difficulty]}20`, color: difficultyColor[ex.difficulty] }}>{ex.difficulty}</span>
                        {completedExercises.includes(ex.id) && <span className="badge" style={{ background: "#059669" + "20", color: "#059669" }}>✓ Selesai</span>}
                      </div>
                      <div className="sora" style={{ fontSize: 15, fontWeight: 700, color: "#fff" }}>{ex.title}</div>
                    </div>
                    <span style={{ color: mod.color, fontSize: 20, fontWeight: 700 }}>{expandedEx === ex.id ? "−" : "+"}</span>
                  </div>

                  {expandedEx === ex.id && (
                    <div style={{ padding: "0 24px 24px", borderTop: "1px solid #1e1e3a" }}>
                      <p style={{ fontSize: 13, color: "#bbb", lineHeight: 1.7, margin: "16px 0" }}>{ex.desc}</p>
                      
                      <div style={{ marginBottom: 12 }}>
                        <div className="sora" style={{ fontSize: 11, fontWeight: 700, color: "#555", letterSpacing: 2, marginBottom: 8 }}>KODE STARTER</div>
                        <pre className="mono" style={{ background: "#0D0D1A", padding: 16, borderRadius: 8, fontSize: 11.5, lineHeight: 1.8, color: "#93c5fd", border: "1px solid #1e2a4a", overflowX: "auto" }}>
                          {ex.code}
                        </pre>
                      </div>

                      <div style={{ display: "flex", gap: 10, marginTop: 16, flexWrap: "wrap" }}>
                        <button onClick={() => setShowHint(p => ({ ...p, [ex.id]: !p[ex.id] }))}
                          className="sora" style={{ padding: "8px 16px", background: "#1e1e3a", border: `1px solid ${mod.color}40`, borderRadius: 6, color: mod.color, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "'Sora', sans-serif" }}>
                          💡 {showHint[ex.id] ? "Sembunyikan" : "Lihat"} Hint
                        </button>
                        <button onClick={() => setShowAnswer(p => ({ ...p, [ex.id]: !p[ex.id] }))}
                          className="sora" style={{ padding: "8px 16px", background: "#1e1e3a", border: "1px solid #2a2a4a", borderRadius: 6, color: "#aaa", fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "'Sora', sans-serif" }}>
                          👁 {showAnswer[ex.id] ? "Sembunyikan" : "Lihat"} Solusi
                        </button>
                        {!completedExercises.includes(ex.id) && (
                          <button onClick={() => setCompletedExercises(p => [...p, ex.id])}
                            className="sora" style={{ padding: "8px 16px", background: `${mod.color}`, border: "none", borderRadius: 6, color: "#fff", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "'Sora', sans-serif" }}>
                            ✓ Tandai Selesai
                          </button>
                        )}
                      </div>

                      {showHint[ex.id] && (
                        <div style={{ marginTop: 14, padding: "12px 16px", background: `${mod.color}10`, border: `1px solid ${mod.color}30`, borderRadius: 8 }}>
                          <div className="sora" style={{ fontSize: 11, fontWeight: 700, color: mod.color, marginBottom: 4 }}>HINT</div>
                          <p className="mono" style={{ fontSize: 12, color: "#ccc", lineHeight: 1.6 }}>{ex.hint}</p>
                        </div>
                      )}

                      {showAnswer[ex.id] && (
                        <div style={{ marginTop: 14 }}>
                          <div className="sora" style={{ fontSize: 11, fontWeight: 700, color: "#555", letterSpacing: 2, marginBottom: 8 }}>SOLUSI REFERENSI</div>
                          <pre className="mono" style={{ background: "#0a1a0a", padding: 16, borderRadius: 8, fontSize: 11.5, lineHeight: 1.8, color: "#86efac", border: "1px solid #1a3a1a", overflowX: "auto" }}>
                            {ex.answer}
                          </pre>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* KUIS TAB */}
          {activeTab === "kuis" && (
            <div>
              <div style={{ marginBottom: 20, padding: "16px 20px", background: "#13132a", borderRadius: 10, border: "1px solid #1e1e3a" }}>
                <div className="sora" style={{ fontSize: 13, color: "#aaa" }}>Jawab semua pertanyaan untuk menyelesaikan modul ini. Nilai minimal: <strong style={{ color: mod.color }}>2/3</strong></div>
              </div>

              <div style={{ display: "grid", gap: 16 }}>
                {mod.quiz.map((q, qi) => (
                  <div key={qi} style={{ background: "#13132a", borderRadius: 12, padding: "20px", border: "1px solid #1e1e3a" }}>
                    <div className="sora" style={{ fontSize: 14, fontWeight: 600, color: "#fff", marginBottom: 14, lineHeight: 1.5 }}>
                      <span className="mono" style={{ color: mod.color, marginRight: 8 }}>Q{qi+1}.</span>{q.q}
                    </div>
                    <div style={{ display: "grid", gap: 8 }}>
                      {q.opts.map((opt, oi) => {
                        let bg = "#0D0D1A", border = "#2a2a4a", color = "#bbb";
                        if (quizAnswers[qi] === oi) { bg = `${mod.color}20`; border = mod.color; color = "#fff"; }
                        if (quizSubmitted) {
                          if (oi === q.ans) { bg = "#059669" + "20"; border = "#059669"; color = "#86efac"; }
                          else if (quizAnswers[qi] === oi && oi !== q.ans) { bg = "#DC2626" + "20"; border = "#DC2626"; color = "#fca5a5"; }
                        }
                        return (
                          <div key={oi} className="quiz-opt" onClick={() => handleQuizAnswer(qi, oi)}
                            style={{ padding: "10px 16px", background: bg, border: `1.5px solid ${border}`, borderRadius: 8, fontSize: 13, color, cursor: quizSubmitted ? "default" : "pointer", display: "flex", gap: 10, alignItems: "center", transition: "all 0.2s" }}>
                            <span className="mono" style={{ fontSize: 11, opacity: 0.7 }}>{String.fromCharCode(65+oi)}.</span> {opt}
                            {quizSubmitted && oi === q.ans && <span style={{ marginLeft: "auto" }}>✓</span>}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {!quizSubmitted ? (
                <button onClick={submitQuiz} disabled={Object.keys(quizAnswers).length < mod.quiz.length}
                  className="sora" style={{ marginTop: 20, width: "100%", padding: "14px", background: Object.keys(quizAnswers).length < mod.quiz.length ? "#1e1e3a" : mod.color, border: "none", borderRadius: 10, color: Object.keys(quizAnswers).length < mod.quiz.length ? "#555" : "#fff", fontSize: 14, fontWeight: 700, cursor: Object.keys(quizAnswers).length < mod.quiz.length ? "not-allowed" : "pointer", fontFamily: "'Sora', sans-serif" }}>
                  Kumpulkan Jawaban ({Object.keys(quizAnswers).length}/{mod.quiz.length} dijawab)
                </button>
              ) : (
                <div style={{ marginTop: 20, padding: "20px", background: quizScore >= 2 ? "#059669" + "15" : "#DC2626" + "15", borderRadius: 10, border: `1px solid ${quizScore >= 2 ? "#059669" : "#DC2626"}40`, textAlign: "center" }}>
                  <div className="sora" style={{ fontSize: 28, fontWeight: 800, color: quizScore >= 2 ? "#86efac" : "#fca5a5", marginBottom: 6 }}>{quizScore}/{mod.quiz.length}</div>
                  <div className="sora" style={{ fontSize: 14, color: "#aaa", marginBottom: 16 }}>
                    {quizScore === 3 ? "🎉 Sempurna! Modul selesai!" : quizScore >= 2 ? "✅ Lulus! Modul selesai!" : "❌ Coba lagi ya. Belajar materinya kembali!"}
                  </div>
                  <button onClick={resetQuiz} className="sora" style={{ padding: "8px 20px", background: "#1e1e3a", border: "1px solid #2a2a4a", borderRadius: 8, color: "#aaa", cursor: "pointer", fontSize: 13, fontFamily: "'Sora', sans-serif" }}>
                    Ulangi Kuis
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}