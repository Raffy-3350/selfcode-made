/* chatbot.js — local portfolio chatbot for Raffy Lapiz, no API */

/* ─── INJECT CHAT CARD STYLES ────────────────────────────────── */
const _style = document.createElement('style');
_style.textContent = `
  .chat-cards { display:flex; flex-direction:column; gap:10px; width:100%; }
  .chat-proj-card {
    background: var(--glass);
    border: 1px solid var(--line);
    border-radius: 14px;
    overflow: hidden;
    width: 100%;
    transition: transform .2s ease, box-shadow .2s ease;
  }
  .chat-proj-card:hover { transform:translateY(-2px); box-shadow:0 6px 20px rgba(0,0,0,.15); }
  .chat-proj-img {
    width:100%; height:110px; object-fit:cover;
    display:block; background: var(--line);
  }
  .chat-proj-body { padding:10px 12px 12px; }
  .chat-proj-title { font-size:13px; font-weight:700; color:var(--ink); margin:0 0 3px; }
  .chat-proj-tags { font-size:11px; color:var(--ink-soft); margin:0 0 8px; }
  .chat-proj-link {
    display:inline-flex; align-items:center; gap:4px;
    font-size:12px; font-weight:600; color:var(--btn-bg);
    text-decoration:none; background:none; border:none;
    cursor:pointer; padding:0; font-family:inherit;
  }
  .chat-proj-link:hover { text-decoration:underline; }

  .chat-resume-card {
    background: var(--glass);
    border: 1px solid var(--line);
    border-radius: 14px;
    padding: 14px 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    width: 100%;
    box-sizing: border-box;
  }
  .chat-resume-top {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .chat-resume-icon {
    width:36px; height:36px; border-radius:9px;
    background:var(--btn-bg); color:var(--btn-text);
    display:flex; align-items:center; justify-content:center;
    flex-shrink:0;
  }
  .chat-resume-icon svg { width:17px; height:17px; fill:none; stroke:currentColor; stroke-width:1.8; stroke-linecap:round; stroke-linejoin:round; }
  .chat-resume-info { flex:1; min-width:0; }
  .chat-resume-name { font-size:13px; font-weight:700; color:var(--ink); margin:0 0 1px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .chat-resume-sub { font-size:11px; color:var(--ink-soft); margin:0; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .chat-resume-btns { display:flex; gap:8px; }
  .chat-resume-btn {
    flex:1; font-size:12px; font-weight:600; font-family:inherit;
    padding:8px 0; border-radius:99px; cursor:pointer;
    border: 1.5px solid var(--line);
    background: none; color: var(--ink);
    transition: opacity .2s;
    text-align:center;
  }
  .chat-resume-btn.primary {
    background: var(--btn-bg); color: var(--btn-text); border-color: var(--btn-bg);
  }
  .chat-resume-btn:hover { opacity:.8; }

  .msg.bot .chat-cards,
  .msg.bot .chat-resume-card { margin-top:2px; }
  .msg.bot:has(.chat-cards),
  .msg.bot:has(.chat-resume-card) {
    background: transparent !important;
    padding: 0 !important;
    border: none !important;
    box-shadow: none !important;
  }
`;
document.head.appendChild(_style);

/* ─── PROJECT DATA ───────────────────────────────────────────── */
const PROJECTS = [
  {
    title: 'Civentral Web',
    tags: 'PHP · Tailwind · PostgreSQL · Supabase',
    img: '/assets/images/civentral-web.jfif',
    url: 'https://healthsanitation.civentral.tech/login.php',
  },
  {
    title: 'Booking Platform',
    tags: 'PHP · MySQL',
    img: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&q=80',
    url: '#',
  },
  {
    title: 'Civentral Application',
    tags: 'React Native · Expo Go · Supabase · TypeScript',
    img: '/assets/images/civentral-app.jfif',
    url: 'https://civentral.tech/#download-app',
  },
];

/* ─── CARD RENDERERS ─────────────────────────────────────────── */
function buildProjectCards() {
  const wrap = document.createElement('div');
  wrap.className = 'chat-cards';
  PROJECTS.forEach(p => {
    wrap.innerHTML += `
      <div class="chat-proj-card">
        <img class="chat-proj-img" src="${p.img}" alt="${p.title}" loading="lazy">
        <div class="chat-proj-body">
          <p class="chat-proj-title">${p.title}</p>
          <p class="chat-proj-tags">${p.tags}</p>
          ${p.url !== '#'
        ? `<a class="chat-proj-link" href="${p.url}" target="_blank" rel="noopener">View Project ↗</a>`
        : `<span class="chat-proj-link" style="opacity:.4;cursor:default;">Coming Soon</span>`}
        </div>
      </div>`;
  });
  return wrap;
}

function buildResumeCard() {
  const card = document.createElement('div');
  card.className = 'chat-resume-card';
  card.innerHTML = `
    <div class="chat-resume-top">
      <div class="chat-resume-icon">
        <svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/></svg>
      </div>
      <div class="chat-resume-info">
        <p class="chat-resume-name">Raffy Lapiz — Resume</p>
        <p class="chat-resume-sub">Full-Stack Developer &amp; Designer</p>
      </div>
    </div>
    <div class="chat-resume-btns">
      <button class="chat-resume-btn" id="chatResumeView">View</button>
      <button class="chat-resume-btn primary" id="chatResumeDl">⬇ Download PDF</button>
    </div>`;
  // bind after inserted
  setTimeout(() => {
    const v = document.getElementById('chatResumeView');
    const d = document.getElementById('chatResumeDl');
    if (v) v.addEventListener('click', () => {
      if (typeof openResume === 'function') openResume();
    });
    if (d) d.addEventListener('click', () => {
      document.getElementById('rmDownload')?.click();
      if (typeof openResume === 'function') openResume();
    });
  }, 50);
  return card;
}

/* ─── BAD WORDS ─────────────────────────────────────────────── */
const BAD_WORDS = [
  // English
  'fuck', 'f*ck', 'fck', 'fuk', 'fuq', 'shit', 'sh1t', 'sht', 'bitch', 'b1tch', 'biatch',
  'asshole', 'ass', 'a$$', 'a55', 'bastard', 'crap', 'piss', 'cock', 'dick', 'd1ck',
  'pussy', 'cunt', 'slut', 'whore', 'hoe', 'nigger', 'nigga', 'niga', 'faggot', 'fag',
  'retard', 'retarded', 'motherfucker', 'mofo', 'mf', 'wtf', 'stfu', 'gtfo',
  'jackass', 'dumbass', 'dipshit', 'bullshit', 'horny', 'porn', 'nude', 'naked',
  // Filipino
  'putang', 'puta', 'putcha', 'putragis', 'tangina', 'tang ina', 'tang-ina',
  'potangina', 'potang ina', 'gago', 'gaga', 'bobo', 'boba', 'ulol', 'tanga',
  'hangal', 'hunghang', 'inutil', 'leche', 'lintik', 'siraulo', 'amputa',
  'punyeta', 'tarantado', 'tarantada', 'bwisit', 'hayop', 'pakingshet',
  'pakshet', 'pakyu', 'kupal', 'bilat', 'titi', 'puke', 'kantot', 'jakol',
  'salot', 'peste', 'hinayupak', 'yawa', 'demonyo', 'hudas', 'ungas', 'engot',
  'gunggong', 'buang', 'animal',
];

const BAD_REPLIES = [
  "Let's keep it respectful! Ask me about Raffy's skills or projects. 😊",
  "Please keep the convo professional. What would you like to know about Raffy?",
  "That language isn't welcome here. Feel free to ask about skills, projects, or availability!",
  "Let's stay friendly! I'm happy to help with anything about Raffy's portfolio.",
];

function hasBadWord(t) {
  const s = t.toLowerCase().replace(/\s+/g, ' ');
  return BAD_WORDS.some(w => s.includes(w));
}

/* ─── KNOWLEDGE BASE ────────────────────────────────────────── */
const KB = [
  {
    k: ['hello', 'hi', 'hey', 'sup', 'yo', 'good morning', 'good afternoon', 'good evening', 'musta', 'kumusta', 'kamusta'],
    r: [
      "Hey there! 👋 I'm Raffy's portfolio assistant.",
      "You can ask me about his skills, projects, experience, education, or how to hire him!"
    ]
  },
  {
    k: ['who', 'about', 'yourself', 'raffy', 'lapiz', 'introduce', 'tell me about', 'whos'],
    r: [
      "Raffy Lapiz is a Full-Stack Developer & Designer with 4+ years of experience building end-to-end web products.",
      "He handles everything solo — from Figma wireframes to deployed code — across design, front-end, back-end, and cloud.",
      "Currently doing UI/UX & editing at Roppets, and leading dev for Civentral (a live government platform in Caloocan City)."
    ]
  },
  {
    k: ['skill', 'tech', 'stack', 'know', 'language', 'tools', 'what can', 'capable', 'expertise'],
    r: [
      "Top tech skills: HTML5 & Figma (100%), CSS (94%), Tailwind CSS (89%), PHP & MySQL (86%), JavaScript (80%).",
      "Also works with Python, Django, Flask, React Native, Supabase, PostgreSQL, Java, Kotlin, Android, and Blender.",
      "Beyond code: System Design (BPMN, DFD), UI/UX wireframing, Project Management, and creative tools like Photoshop, Illustrator, Premiere Pro, and Canva."
    ]
  },
  {
    k: ['html', 'css', 'tailwind', 'php', 'mysql', 'javascript', 'react', 'python', 'django', 'flask', 'kotlin', 'android', 'blender', 'supabase', 'postgresql', 'figma'],
    r: [
      "Raffy's strongest skills are HTML5, CSS, Figma (94–100%), with Tailwind CSS (89%), PHP & MySQL (86%), and JavaScript (80%).",
      "He also uses React Native, Supabase, PostgreSQL, Python, Django, Flask, Kotlin, Android, and Blender for 3D work."
    ]
  },
  {
    k: ['project', 'work', 'built', 'portfolio', 'civentral', 'booking', 'app', 'website', 'government', 'show', 'recent'],
    r: '__PROJECTS__',
  },
  {
    k: ['experience', 'year', 'long', 'background', 'history', 'career', 'worked'],
    r: [
      "4+ years of experience, 30+ projects delivered — full stack from design to deployment.",
      "Freelance Full-Stack Developer since 2022: 30+ client projects (e-commerce, SaaS, booking systems).",
      "Before that: Junior Web Developer at Studio XYZ (2020–2022), building 10+ client sites."
    ]
  },
  {
    k: ['hire', 'available', 'availability', 'open', 'role', 'opportunity', 'work with', 'collaborate', 'freelance', 'job'],
    r: [
      "Raffy is open to freelance gigs and full-time roles — available 24/7!",
      "Best way to reach him: raffylapiz3350@gmail.com or use the Get In Touch form on this page."
    ]
  },
  {
    k: ['contact', 'email', 'reach', 'message', 'phone', 'number', 'facebook', 'github', 'social'],
    r: [
      "Here's how to reach Raffy:",
      "📧 raffylapiz3350@gmail.com",
      "💻 github.com/Raffy-3350",
      "📘 facebook.com/share/1Ci7cFq1qG/",
      "📞 +63 969 473 4668"
    ]
  },
  {
    k: ['resume', 'cv', 'download', 'pdf'],
    r: '__RESUME__',
  },
  {
    k: ['education', 'school', 'study', 'degree', 'college', 'university', 'course', 'bsit', 'information technology'],
    r: [
      "Raffy is currently taking B.S. Information Technology — Information Management (2023–2026)."
    ]
  },
  {
    k: ['design', 'figma', 'ui', 'ux', 'wireframe', 'prototype', 'creative', 'logo', 'brand', 'vector', 'photoshop', 'illustrator', 'canva', 'premiere'],
    r: [
      "Design is a core part of Raffy's workflow — Figma at 100% for wireframing to high-fidelity prototypes.",
      "Creative tools: Photoshop, Illustrator, Premiere Pro, Canva — covering logo creation, brand identity, video editing, and photo retouching."
    ]
  },
  {
    k: ['team', 'partner', 'colleague', 'joshua', 'sierra', 'josh', 'collab'],
    r: [
      "Raffy collaborates with Joshua Sierra — a fellow full-stack developer.",
      "Joshua's portfolio: joshuasierra.vercel.app | GitHub: github.com/Watot12345"
    ]
  },
  {
    k: ['rate', 'price', 'cost', 'how much', 'charge', 'fee', 'budget', 'salary'],
    r: [
      "Pricing depends on the project scope and requirements.",
      "Reach out at raffylapiz3350@gmail.com to discuss rates and timelines!"
    ]
  },
  {
    k: ['location', 'where', 'based', 'country', 'city', 'manila', 'philippines', 'caloocan'],
    r: [
      "Raffy is based in the Philippines and works remotely — available for clients worldwide!"
    ]
  },
  {
    k: ['thanks', 'thank', 'salamat', 'ty', 'appreciate', 'cool', 'nice', 'great', 'awesome', 'galing'],
    r: ["Anytime! Feel free to ask if you have more questions. 😊"]
  },
  {
    k: ['bye', 'goodbye', 'see you', 'paalam'],
    r: ["Thanks for stopping by! Feel free to come back anytime. 👋"]
  },
  {
    k: ['bot', 'chatbot', 'ai', 'are you real', 'human', 'robot'],
    r: [
      "Yep, I'm a bot — built to answer Qs about Raffy's work.",
      "For anything I can't cover, email raffylapiz3350@gmail.com directly."
    ]
  },
  {
    k: ['help', 'menu', 'commands', 'what can you', 'what do you do', 'options'],
    r: [
      "Ask me about: skills, projects, experience, education, hire/availability, rate, resume, or contact info.",
      "Try tapping a chip below, or type your own Q."
    ]
  },
  {
    k: ['linkedin', 'instagram', 'twitter', 'x.com', 'dribbble', 'behance'],
    r: [
      "Only Facebook and GitHub listed right now — check the contact section for links.",
      "Email raffylapiz3350@gmail.com for anything else."
    ]
  },
  {
    k: ['remote', 'onsite', 'relocate', 'travel', 'in-person'],
    r: [
      "Works remote, worldwide clients — based in Philippines."
    ]
  },
  {
    k: ['call', 'meeting', 'zoom', 'schedule', 'discovery call', 'book a call'],
    r: [
      "No live booking here — email raffylapiz3350@gmail.com to set up a call."
    ]
  },
  {
    k: ['certificate', 'certification', 'award', 'recognition', 'license'],
    r: [
      "Not listed on this site — ask directly via raffylapiz3350@gmail.com for specifics."
    ]
  },
  {
    k: ['yes', 'yeah', 'yep', 'sure', 'ok', 'okay', 'alright'],
    r: ["Cool 👍 what next — skills, projects, or contact info?"]
  },
  {
    k: ['no', 'nope', 'nah', 'not now', 'maybe later'],
    r: ["No worries. Ping me anytime you've got a Q."]
  },
];

function match(msg) {
  const low = msg.toLowerCase();
  let bestEntry = null;
  let bestScore = 0;
  for (const e of KB) {
    let score = 0;
    for (const k of e.k) {
      if (low.includes(k)) score += k.length;
    }
    if (score > bestScore) {
      bestScore = score;
      bestEntry = e;
    }
  }
  return bestEntry ? bestEntry.r : [
    "Hmm, I don't have that info handy.",
    "Email Raffy directly at raffylapiz3350@gmail.com — he reads every message!"
  ];
}

/* ─── DOM ────────────────────────────────────────────────────── */
const chatBtn = document.getElementById('chat-btn');
const chatWindow = document.getElementById('chat-window');
const chatClose = document.getElementById('chatClose');
const chatBody = document.getElementById('chatBody');
const chatInput = document.getElementById('chat-input');
const chatSend = document.getElementById('chat-send');
const chipBar = document.getElementById('chipBar');

let opened = false;

const BOT_ICON = `<svg viewBox="0 0 24 24" style="width:14px;height:14px;fill:none;stroke:var(--btn-text);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;">
  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
</svg>`;

/* ─── BUBBLE ─────────────────────────────────────────────────── */
function addBubble(content, who) {
  const m = document.createElement('div');
  m.className = `msg ${who}`;
  if (typeof content === 'string') {
    m.textContent = content;
  } else {
    // DOM element (card)
    m.appendChild(content);
  }
  chatBody.appendChild(m);
  chatBody.scrollTop = chatBody.scrollHeight;
  return m;
}

/* ─── TYPING INDICATOR ───────────────────────────────────────── */
function showTyping() {
  removeTyping();
  const t = document.createElement('div');
  t.className = 'typing';
  t.id = 'typingIndicator';
  t.innerHTML = `<div class="typing-icon">${BOT_ICON}</div><div class="typing-dots"><span></span><span></span><span></span></div>`;
  chatBody.appendChild(t);
  chatBody.scrollTop = chatBody.scrollHeight;
}
function removeTyping() {
  document.getElementById('typingIndicator')?.remove();
}

/* ─── SEND BUBBLES WITH STAGGER ──────────────────────────────── */
function sendBubbles(replies) {
  // replies: array of strings | '__PROJECTS__' | '__RESUME__'
  const DELAY = 750;

  if (replies === '__PROJECTS__') {
    showTyping();
    setTimeout(() => {
      removeTyping();
      addBubble("Here are Raffy's featured projects:", 'bot');
      setTimeout(() => {
        showTyping();
        setTimeout(() => {
          removeTyping();
          addBubble(buildProjectCards(), 'bot');
        }, DELAY);
      }, 200);
    }, DELAY);
    return;
  }

  if (replies === '__RESUME__') {
    showTyping();
    setTimeout(() => {
      removeTyping();
      addBubble("Here's Raffy's resume — you can view or download it:", 'bot');
      setTimeout(() => {
        showTyping();
        setTimeout(() => {
          removeTyping();
          addBubble(buildResumeCard(), 'bot');
        }, DELAY);
      }, 200);
    }, DELAY);
    return;
  }

  replies.forEach((text, i) => {
    setTimeout(() => showTyping(), i * DELAY);
    setTimeout(() => { removeTyping(); addBubble(text, 'bot'); }, i * DELAY + DELAY);
  });
}

/* ─── SEND ───────────────────────────────────────────────────── */
function send(msg) {
  msg = msg.trim();
  if (!msg) return;
  chipBar.style.display = 'none';
  addBubble(msg, 'user');
  chatInput.value = '';
  if (hasBadWord(msg)) {
    sendBubbles([BAD_REPLIES[Math.floor(Math.random() * BAD_REPLIES.length)]]);
    return;
  }
  sendBubbles(match(msg));
}

/* ─── EVENTS ─────────────────────────────────────────────────── */
chatSend.addEventListener('click', () => send(chatInput.value));
chatInput.addEventListener('keydown', e => { if (e.key === 'Enter') send(chatInput.value); });
chipBar.querySelectorAll('.chip').forEach(chip => {
  chip.addEventListener('click', () => send(chip.textContent.replace(/^[^\w]+/, '').trim()));
});

function toggleChat() {
  opened = !opened;
  chatWindow.classList.toggle('open', opened);
  if (opened && chatBody.children.length === 0) {
    sendBubbles([
      "Hey! 👋 I'm Raffy's assistant.",
      "Ask me about his skills, projects, experience, or how to hire him!"
    ]);
  }
}

chatBtn.addEventListener('click', toggleChat);
chatClose.addEventListener('click', () => { opened = false; chatWindow.classList.remove('open'); });