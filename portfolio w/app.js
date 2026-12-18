/* ==========================================================================
   ANIL KUMAR PORTFOLIO - MAIN JAVASCRIPT ENGINE
   Controls: Dashboard, Canvas Background, Skill Constellation, 
             Web Audio Synthesizer, Project Viewer, and Mock Terminal
   ========================================================================== */

// --- Global Config and App State ---
const state = {
    activeTab: 'overview',
    audioMuted: false,
    terminalHistory: [],
    uptimeStart: Date.now(),
    typewriterActive: false,
    skillsNetwork: null,
    projectTypingInterval: null,
    audioContext: null
};

// --- Custom Synthesizer Engine (Web Audio API) ---
function initAudio() {
    if (!state.audioContext) {
        state.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
}

function playSound(type) {
    if (state.audioMuted) return;
    initAudio();
    if (!state.audioContext) return;
    
    // Resume context if suspended (browser security)
    if (state.audioContext.state === 'suspended') {
        state.audioContext.resume();
    }

    const osc = state.audioContext.createOscillator();
    const gainNode = state.audioContext.createGain();
    
    osc.connect(gainNode);
    gainNode.connect(state.audioContext.destination);

    const now = state.audioContext.currentTime;

    switch (type) {
        case 'hover':
            // High-pass micro-tick for UI hover
            osc.type = 'sine';
            osc.frequency.setValueAtTime(1200, now);
            gainNode.gain.setValueAtTime(0.01, now);
            gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
            osc.start(now);
            osc.stop(now + 0.04);
            break;
            
        case 'click':
            // Standard snappy sci-fi click
            osc.type = 'sine';
            osc.frequency.setValueAtTime(880, now);
            osc.frequency.exponentialRampToValueAtTime(440, now + 0.08);
            gainNode.gain.setValueAtTime(0.05, now);
            gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
            osc.start(now);
            osc.stop(now + 0.08);
            break;

        case 'success':
            // Two-tone rising success sound
            osc.type = 'sine';
            osc.frequency.setValueAtTime(523.25, now); // C5
            osc.frequency.setValueAtTime(659.25, now + 0.08, now + 0.08); // E5
            gainNode.gain.setValueAtTime(0.04, now);
            gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
            osc.start(now);
            osc.stop(now + 0.25);
            break;

        case 'terminal':
            // Snappy mechanical click for typing
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(300, now);
            gainNode.gain.setValueAtTime(0.02, now);
            gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);
            osc.start(now);
            osc.stop(now + 0.03);
            break;

        case 'error':
            // Low alert hum
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(150, now);
            gainNode.gain.setValueAtTime(0.06, now);
            gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
            osc.start(now);
            osc.stop(now + 0.25);
            break;
    }
}

// --- Dynamic Starfield Backdrop Canvas ---
function initBackgroundCanvas() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let stars = [];
    let mouse = { x: null, y: null };
    
    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    window.addEventListener('resize', resize);
    resize();
    
    // Generate star points
    const starCount = Math.floor((canvas.width * canvas.height) / 12000);
    for (let i = 0; i < starCount; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 1.5 + 0.5,
            vx: (Math.random() - 0.5) * 0.2,
            vy: (Math.random() - 0.5) * 0.2,
            color: Math.random() > 0.5 ? 'rgba(0, 242, 254, ' + (Math.random() * 0.3) + ')' : 'rgba(137, 44, 220, ' + (Math.random() * 0.3) + ')'
        });
    }
    
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });
    
    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });
    
    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw constellation lines
        for (let i = 0; i < stars.length; i++) {
            const s1 = stars[i];
            
            // Move stars
            s1.x += s1.vx;
            s1.y += s1.vy;
            
            // Boundary wrap
            if (s1.x < 0) s1.x = canvas.width;
            if (s1.x > canvas.width) s1.x = 0;
            if (s1.y < 0) s1.y = canvas.height;
            if (s1.y > canvas.height) s1.y = 0;
            
            // Mouse gravity
            if (mouse.x && mouse.y) {
                const dx = mouse.x - s1.x;
                const dy = mouse.y - s1.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 150) {
                    s1.x += dx * 0.005;
                    s1.y += dy * 0.005;
                }
            }
            
            ctx.beginPath();
            ctx.arc(s1.x, s1.y, s1.r, 0, Math.PI * 2);
            ctx.fillStyle = s1.color;
            ctx.fill();
            
            // Connect close stars
            for (let j = i + 1; j < stars.length; j++) {
                const s2 = stars[j];
                const dx = s1.x - s2.x;
                const dy = s1.y - s2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < 100) {
                    ctx.beginPath();
                    ctx.moveTo(s1.x, s1.y);
                    ctx.lineTo(s2.x, s2.y);
                    ctx.strokeStyle = `rgba(0, 242, 254, ${(1 - dist/100) * 0.08})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
        
        requestAnimationFrame(draw);
    }
    draw();
}

// --- Live Telemetry Tickers ---
function initTelemetry() {
    const cpuTempEl = document.getElementById('cpu-temp');
    const sysUptimeEl = document.getElementById('sys-uptime');
    const locTimeEl = document.getElementById('loc-time');
    const memFillEl = document.getElementById('mem-fill');
    const memValEl = document.getElementById('mem-value');

    // Fluctuating metric helpers
    function updateHardwareStats() {
        // Temperature fluctuations
        const baseTemp = 37.5;
        const currentTemp = (baseTemp + Math.sin(Date.now() / 5000) * 1.5).toFixed(1);
        cpuTempEl.textContent = `${currentTemp}°C`;

        // RAM load fluctuations
        const baseRam = 41.2;
        const currentRam = Math.floor(baseRam + Math.cos(Date.now() / 7000) * 2.8);
        memFillEl.style.width = `${currentRam}%`;
        memValEl.textContent = `${currentRam}%`;
    }

    // Time calculations
    function updateClock() {
        const now = new Date();
        locTimeEl.textContent = now.toTimeString().split(' ')[0];

        // Session duration calculator
        const diffMs = Date.now() - state.uptimeStart;
        const secs = Math.floor((diffMs / 1000) % 60);
        const mins = Math.floor((diffMs / 60000) % 60);
        const hrs = Math.floor((diffMs / 3600000) % 24);
        
        const pad = (num) => String(num).padStart(2, '0');
        sysUptimeEl.textContent = `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
    }

    setInterval(updateClock, 1000);
    setInterval(updateHardwareStats, 2000);
    updateClock();
    updateHardwareStats();
}

// --- Tab Navigation Coordinator ---
function initTabNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');
    const viewPanes = document.querySelectorAll('.view-pane');
    const breadcrumbLabel = document.getElementById('current-tab-label');

    navButtons.forEach(btn => {
        btn.addEventListener('mouseenter', () => playSound('hover'));
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');
            if (tabId === state.activeTab) return;
            
            playSound('click');

            // Deactivate current
            navButtons.forEach(b => b.classList.remove('active'));
            viewPanes.forEach(p => p.classList.remove('active'));

            // Activate select
            btn.classList.add('active');
            const targetPane = document.getElementById(`pane-${tabId}`);
            if (targetPane) {
                targetPane.classList.add('active');
            }

            breadcrumbLabel.textContent = tabId.toUpperCase().replace('-', '_');
            state.activeTab = tabId;

            // Trigger visual refreshes on view mount
            if (tabId === 'skills') {
                setTimeout(resizeSkillsCanvas, 100);
            } else if (tabId === 'projects') {
                loadProjectSource();
            } else if (tabId === 'overview') {
                triggerTypewriter();
            } else if (tabId === 'terminal') {
                setTimeout(() => document.getElementById('terminal-input').focus(), 50);
            }
        });
    });
}

// --- Sound Controls Toggle ---
function initSoundToggle() {
    const btn = document.getElementById('sound-toggle-btn');
    const label = document.getElementById('sound-btn-text');
    if (!btn) return;

    btn.addEventListener('click', () => {
        state.audioMuted = !state.audioMuted;
        if (state.audioMuted) {
            btn.classList.add('muted');
            label.textContent = "AUDIO FEEDBACK: OFF";
        } else {
            btn.classList.remove('muted');
            label.textContent = "AUDIO FEEDBACK: ON";
            playSound('click');
        }
    });
}

// --- Typewriter Summary Animation ---
const SUMMARY_TEXT = `Software Developer Intern at TheC1RCLE with experience building scalable backend systems, distributed applications, and AI-powered solutions. Proficient in JavaScript, TypeScript, Node.js, PostgreSQL, Redis, and Python, with strong foundations in data structures, algorithms, and system design. Currently pursuing B.Tech in Artificial Intelligence & Data Science at IIIT Raichur (Class of 2027).`;

function triggerTypewriter() {
    const textTarget = document.getElementById('typewriter-text');
    if (!textTarget) return;
    
    textTarget.innerHTML = '';
    textTarget.classList.add('typewriter-cursor');
    
    let index = 0;
    state.typewriterActive = true;
    
    function type() {
        if (!state.typewriterActive || state.activeTab !== 'overview') return;
        
        if (index < SUMMARY_TEXT.length) {
            textTarget.textContent += SUMMARY_TEXT.charAt(index);
            index++;
            
            // Typist ticks
            if (index % 3 === 0) {
                playSound('terminal');
            }
            
            setTimeout(type, 15 + Math.random() * 15);
        } else {
            textTarget.classList.remove('typewriter-cursor');
            state.typewriterActive = false;
        }
    }
    type();
}

// --- Project Code Simulation Specifications ---
const PROJECTS_DATA = {
    scheduler: {
        title: "Distributed Event Scheduling Engine",
        github: "https://github.com",
        live: "",
        filename: "distributed-scheduler.js",
        desc: "Designed and developed a distributed event scheduling engine with exactly-once execution semantics using Node.js, PostgreSQL, Redis, and Docker. Implemented lock mechanisms, worker clusters, lease-based fault recoveries, and real-time telemetry pipelines.",
        bullets: [
            "Leveraged atomic claim protocols, lease fault recoveries, and clock syncs to guarantee absolute stability.",
            "Handled 10,000+ event workloads on a 5-worker cluster, retaining p99 scheduling variance under 110ms and sub-50ms median latency."
        ],
        code: `// distributed-scheduler.js
const Redis = require('ioredis');
const { Client } = require('pg');

class EventScheduler {
  constructor(config) {
    this.redis = new Redis(config.redisUrl);
    this.db = new Client(config.dbUrl);
    this.workerId = \`worker-\${Math.random().toString(36).substr(2, 9)}\`;
  }

  async acquireLease(eventId, durationMs) {
    const key = \`lease:event:\${eventId}\`;
    // Atomic claim protocol utilizing Redis SETNX
    const claim = await this.redis.set(key, this.workerId, 'NX', 'PX', durationMs);
    return claim === 'OK';
  }
  
  async executeEvent(event) {
    if (await this.acquireLease(event.id, 5000)) {
      try {
        console.log(\`[\${this.workerId}] Processing event: \${event.name}\`);
        await this.db.query('UPDATE events SET status = $1 WHERE id = $2', ['EXECUTED', event.id]);
      } catch (err) {
        // Lease fault recovery
        await this.redis.del(\`lease:event:\${event.id}\`);
      }
    }
  }
}`
    },
    chatoms: {
        title: "Chatoms – Real-Time Chat Application",
        github: "https://github.com",
        live: "https://render.com",
        filename: "server.js",
        desc: "Scalable real-time chatting platform featuring low-latency socket messaging, room-based presence indicator configurations, and secure user authentications.",
        bullets: [
            "Utilized Socket.io for bi-directional real-time events, JWT auth token authorization, and MongoDB schema definitions.",
            "Fully deployed on cloud architectures with support for stable socket scaling and concurrent messaging pipelines."
        ],
        code: `// server.js - Socket.io chat portal
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

io.on('connection', (socket) => {
  console.log(\`User connected: \${socket.id}\`);
  
  socket.on('join_room', (roomId) => {
    socket.join(roomId);
    socket.to(roomId).emit('user_joined', { userId: socket.id });
  });

  socket.on('send_message', ({ roomId, message, sender }) => {
    io.to(roomId).emit('receive_message', { 
        sender, 
        message, 
        timestamp: Date.now() 
    });
  });
});`
    },
    rag: {
        title: "RAG Document Q&A System",
        github: "https://github.com",
        live: "",
        filename: "rag_engine.py",
        desc: "End-to-end Retrieval-Augmented Generation (RAG) system capable of parsing documents, computing embeddings, indexing vectors, and generating citations.",
        bullets: [
            "Structured robust document extraction streams using FastAPI, LangChain, ChromaDB, and Google Gemini API.",
            "Sub-200ms vector similarity lookups with multi-turn conversations and page-level attribution markers."
        ],
        code: `# rag_engine.py - LangChain & Gemini integration
from fastapi import FastAPI
from langchain_community.vectorstores import Chroma
from langchain_google_genai import GoogleGenerativeAIEmbeddings
import google.generativeai as genai

app = FastAPI()
embeddings = GoogleGenerativeAIEmbeddings(model="models/embedding-001")
db = Chroma(persist_directory="./chroma_db", embedding_function=embeddings)

@app.post("/query")
async def query_document(question: str):
    docs = db.similarity_search(question, k=3)
    context = "\\n".join([doc.page_content for doc in docs])
    model = genai.GenerativeModel('gemini-1.5-flash')
    response = model.generate_content(
        f"Context:\\n{context}\\n\\nQ: {question}"
    )
    return {
        "answer": response.text, 
        "sources": [d.metadata for d in docs]
    }
`
    },
    chess: {
        title: "Chess Game Web Application",
        github: "https://github.com",
        live: "",
        filename: "chess-sync.ts",
        desc: "Real-time, multiplayer browser chess application built with custom socket.io interfaces and type-safe chess rules.",
        bullets: [
            "Features drag-and-drop gameplay, validation algorithms, and real-time state synchronizations.",
            "TypeScript interfaces optimize DOM render updates and prevent state drift."
        ],
        code: `// chess-sync.ts - multiplayer engine state
import { Chess } from 'chess.js';
import { Socket } from 'socket.io-client';

export class ChessGameManager {
  private game: Chess;
  private socket: Socket;

  constructor(socket: Socket) {
    this.game = new Chess();
    this.socket = socket;
  }

  public makeMove(from: string, to: string): boolean {
    const move = this.game.move({ from, to, promotion: 'q' });
    if (move) {
      // Sync coordinates with socket peer
      this.socket.emit('move_made', { 
        from, 
        to, 
        fen: this.game.fen() 
      });
      return true;
    }
    return false;
  }
}`
    }
};

function initProjectsSection() {
    const listItems = document.querySelectorAll('.project-item');
    listItems.forEach(item => {
        item.addEventListener('mouseenter', () => playSound('hover'));
        item.addEventListener('click', () => {
            listItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            playSound('click');
            loadProjectSource(item.getAttribute('data-project'));
        });
    });
}

function loadProjectSource(projectId = 'scheduler') {
    const data = PROJECTS_DATA[projectId];
    if (!data) return;

    // Clear previous project interval
    if (state.projectTypingInterval) {
        clearInterval(state.projectTypingInterval);
    }

    // Set textual details
    document.getElementById('project-file-header').textContent = data.filename;
    document.getElementById('project-title').textContent = data.title;
    document.getElementById('project-long-desc').textContent = data.desc;
    document.getElementById('project-github').setAttribute('href', data.github);
    
    const liveBtn = document.getElementById('project-live');
    if (data.live) {
        liveBtn.classList.remove('hidden');
        liveBtn.setAttribute('href', data.live);
    } else {
        liveBtn.classList.add('hidden');
    }

    // Map list points
    const bulletsContainer = document.getElementById('project-bullets');
    bulletsContainer.innerHTML = '';
    data.bullets.forEach(bullet => {
        const li = document.createElement('li');
        li.textContent = bullet;
        bulletsContainer.appendChild(li);
    });

    // Run Code typing simulator
    const codeContainer = document.getElementById('code-stream-target');
    codeContainer.textContent = '';
    
    let charIndex = 0;
    const rawCode = data.code;
    
    state.projectTypingInterval = setInterval(() => {
        if (charIndex < rawCode.length) {
            codeContainer.textContent += rawCode.charAt(charIndex);
            charIndex++;
            
            // Typist ticks
            if (charIndex % 5 === 0) {
                playSound('terminal');
            }
            
            // Scroll syntax panel as it writes
            const parent = codeContainer.parentElement.parentElement;
            parent.scrollTop = parent.scrollHeight;
        } else {
            clearInterval(state.projectTypingInterval);
            // Apply simple highlight replacements on finished string
            highlightFinishedCode(codeContainer);
        }
    }, 4);
}

function highlightFinishedCode(element) {
    let html = element.textContent;

    // Custom basic regex-based syntax highlight replacing
    // Keywords
    html = html.replace(/\b(const|let|var|class|constructor|async|await|return|new|import|from|export|private|async|await|try|catch|require|module\.exports|typeof|instanceof)\b/g, '<span class="code-keyword">$1</span>');
    // Numbers
    html = html.replace(/\b(\d+)\b/g, '<span class="code-number">$1</span>');
    // Function keywords
    html = html.replace(/\b(function|console\.log|db\.query|set|del|emit|join|on)\b/g, '<span class="code-function">$1</span>');
    // Single line comments
    html = html.replace(/(\/\/.*)/g, '<span class="code-comment">$1</span>');
    // Python comments
    html = html.replace(/(#.*)/g, '<span class="code-comment">$1</span>');

    element.innerHTML = html;
}

// --- Skills Constellation Canvas Graph (Force-directed layout) ---
let skillsCanvas, skillsCtx;
let skillNodes = [];
let skillLinks = [];
let hoveredNode = null;
let draggedNode = null;

function initSkillsNetwork() {
    skillsCanvas = document.getElementById('skills-network-canvas');
    if (!skillsCanvas) return;
    skillsCtx = skillsCanvas.getContext('2d');

    // Define Node Objects
    const skillsList = [
        // Center Anchor
        { id: 'Root', label: 'ANIL', group: 0, r: 25, x: 200, y: 200, color: '#fff' },
        
        // Languages (Group 1)
        { id: 'JavaScript', label: 'JS', group: 1, r: 16, x: 120, y: 120, color: varColor('--accent-cyan') },
        { id: 'TypeScript', label: 'TS', group: 1, r: 16, x: 80, y: 150, color: varColor('--accent-cyan') },
        { id: 'Python', label: 'Python', group: 1, r: 16, x: 100, y: 80, color: varColor('--accent-cyan') },
        
        // Frameworks (Group 2)
        { id: 'Node.js', label: 'Node.js', group: 2, r: 18, x: 280, y: 120, color: varColor('--accent-purple') },
        { id: 'React.js', label: 'React', group: 2, r: 18, x: 320, y: 160, color: varColor('--accent-purple') },
        { id: 'FastAPI', label: 'FastAPI', group: 2, r: 15, x: 250, y: 80, color: varColor('--accent-purple') },
        
        // Databases / Storage (Group 3)
        { id: 'PostgreSQL', label: 'PostgreSQL', group: 3, r: 16, x: 150, y: 280, color: varColor('--accent-yellow') },
        { id: 'Redis', label: 'Redis', group: 3, r: 18, x: 220, y: 300, color: varColor('--accent-yellow') },
        { id: 'MongoDB', label: 'MongoDB', group: 3, r: 16, x: 290, y: 270, color: varColor('--accent-yellow') },
        
        // Concepts (Group 4)
        { id: 'Docker', label: 'Docker', group: 4, r: 15, x: 50, y: 250, color: varColor('--accent-green') },
        { id: 'System Design', label: 'System Design', group: 4, r: 16, x: 350, y: 240, color: varColor('--accent-green') },
        { id: 'RAG', label: 'RAG', group: 4, r: 16, x: 180, y: 50, color: varColor('--accent-green') }
    ];

    skillNodes = skillsList;

    // Define Connections (Link IDs)
    skillLinks = [
        { source: 'Root', target: 'JavaScript' },
        { source: 'Root', target: 'TypeScript' },
        { source: 'Root', target: 'Python' },
        { source: 'Root', target: 'Node.js' },
        { source: 'Root', target: 'React.js' },
        { source: 'Root', target: 'PostgreSQL' },
        { source: 'Root', target: 'Redis' },
        { source: 'Root', target: 'MongoDB' },
        { source: 'JavaScript', target: 'Node.js' },
        { source: 'TypeScript', target: 'React.js' },
        { source: 'Python', target: 'FastAPI' },
        { source: 'Python', target: 'RAG' },
        { source: 'Node.js', target: 'Redis' },
        { source: 'Node.js', target: 'PostgreSQL' },
        { source: 'React.js', target: 'MongoDB' },
        { source: 'Docker', target: 'Node.js' },
        { source: 'System Design', target: 'Redis' },
        { source: 'System Design', target: 'PostgreSQL' }
    ];

    resizeSkillsCanvas();

    // Attach Mouse events
    skillsCanvas.addEventListener('mousemove', handleCanvasMouseMove);
    skillsCanvas.addEventListener('mousedown', handleCanvasMouseDown);
    window.addEventListener('mouseup', handleCanvasMouseUp);

    // Run animation physics loop
    requestAnimationFrame(updateSkillsPhysics);
}

function varColor(variableName) {
    return getComputedStyle(document.documentElement).getPropertyValue(variableName).trim() || '#fff';
}

function resizeSkillsCanvas() {
    if (!skillsCanvas) return;
    const parent = skillsCanvas.parentElement;
    skillsCanvas.width = parent.clientWidth;
    skillsCanvas.height = parent.clientHeight;
    
    // Reposition Root to center
    const rootNode = skillNodes.find(n => n.id === 'Root');
    if (rootNode) {
        rootNode.x = skillsCanvas.width / 2;
        rootNode.y = skillsCanvas.height / 2;
    }
}

function updateSkillsPhysics() {
    if (state.activeTab !== 'skills' || !skillsCanvas) {
        requestAnimationFrame(updateSkillsPhysics);
        return;
    }

    const width = skillsCanvas.width;
    const height = skillsCanvas.height;

    // Keep root node fixed in center
    const rootNode = skillNodes.find(n => n.id === 'Root');
    if (rootNode && !draggedNode) {
        rootNode.x = width / 2;
        rootNode.y = height / 2;
    }

    // Apply basic physics (attractive spring forces and repulsive node forces)
    // 1. Repulsion between all nodes
    for (let i = 0; i < skillNodes.length; i++) {
        const n1 = skillNodes[i];
        for (let j = i + 1; j < skillNodes.length; j++) {
            const n2 = skillNodes[j];
            const dx = n2.x - n1.x;
            const dy = n2.y - n1.y;
            const dist = Math.sqrt(dx * dx + dy * dy) || 1;
            
            // Force inverse proportional to distance
            const force = (n1.r + n2.r + 40) / (dist * dist) * 12;
            const fx = (dx / dist) * force;
            const fy = (dy / dist) * force;

            if (n1.id !== 'Root' && n1 !== draggedNode) {
                n1.x -= fx;
                n1.y -= fy;
            }
            if (n2.id !== 'Root' && n2 !== draggedNode) {
                n2.x += fx;
                n2.y += fy;
            }
        }
    }

    // 2. Spring tension along link paths
    skillLinks.forEach(link => {
        const sourceNode = skillNodes.find(n => n.id === link.source);
        const targetNode = skillNodes.find(n => n.id === link.target);
        if (!sourceNode || !targetNode) return;

        const dx = targetNode.x - sourceNode.x;
        const dy = targetNode.y - sourceNode.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        const restLength = 100; // desired distance
        const k = 0.02; // spring constant
        const force = (dist - restLength) * k;

        const fx = (dx / dist) * force;
        const fy = (dy / dist) * force;

        if (sourceNode.id !== 'Root' && sourceNode !== draggedNode) {
            sourceNode.x += fx;
            sourceNode.y += fy;
        }
        if (targetNode.id !== 'Root' && targetNode !== draggedNode) {
            targetNode.x -= fx;
            targetNode.y -= fy;
        }
    });

    // 3. Keep in boundaries
    skillNodes.forEach(node => {
        if (node === draggedNode) return;
        const margin = 30;
        if (node.x < margin) node.x = margin;
        if (node.x > width - margin) node.x = width - margin;
        if (node.y < margin) node.y = margin;
        if (node.y > height - margin) node.y = height - margin;
    });

    // Render Canvas
    skillsCtx.clearRect(0, 0, width, height);

    // Draw Links
    skillLinks.forEach(link => {
        const sourceNode = skillNodes.find(n => n.id === link.source);
        const targetNode = skillNodes.find(n => n.id === link.target);
        if (!sourceNode || !targetNode) return;

        skillsCtx.beginPath();
        skillsCtx.moveTo(sourceNode.x, sourceNode.y);
        skillsCtx.lineTo(targetNode.x, targetNode.y);
        
        // Glow link if hovered
        if (hoveredNode && (hoveredNode.id === link.source || hoveredNode.id === link.target)) {
            skillsCtx.strokeStyle = 'rgba(0, 242, 254, 0.4)';
            skillsCtx.lineWidth = 2;
        } else {
            skillsCtx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
            skillsCtx.lineWidth = 1;
        }
        skillsCtx.stroke();
    });

    // Draw Nodes
    skillNodes.forEach(node => {
        skillsCtx.beginPath();
        skillsCtx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
        
        // Style node
        if (node === hoveredNode) {
            skillsCtx.fillStyle = 'rgba(0, 242, 254, 0.2)';
            skillsCtx.strokeStyle = varColor('--accent-cyan');
            skillsCtx.lineWidth = 2;
        } else {
            skillsCtx.fillStyle = 'rgba(13, 22, 41, 0.9)';
            skillsCtx.strokeStyle = node.color;
            skillsCtx.lineWidth = 1.5;
        }
        
        skillsCtx.fill();
        skillsCtx.stroke();

        // Label
        skillsCtx.fillStyle = '#fff';
        skillsCtx.font = `500 ${node.id === 'Root' ? 10 : 8}px 'Fira Code', monospace`;
        skillsCtx.textAlign = 'center';
        skillsCtx.textBaseline = 'middle';
        skillsCtx.fillText(node.label, node.x, node.y);
    });

    requestAnimationFrame(updateSkillsPhysics);
}

function handleCanvasMouseMove(e) {
    const rect = skillsCanvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    if (draggedNode) {
        draggedNode.x = mx;
        draggedNode.y = my;
        return;
    }

    // Hit test
    let found = null;
    for (let node of skillNodes) {
        const dx = node.x - mx;
        const dy = node.y - my;
        if (Math.sqrt(dx*dx + dy*dy) < node.r) {
            found = node;
            break;
        }
    }

    if (found !== hoveredNode) {
        hoveredNode = found;
        if (hoveredNode) {
            playSound('hover');
            highlightSkillBadge(hoveredNode.id);
        } else {
            clearBadgeHighlights();
        }
    }
}

function handleCanvasMouseDown(e) {
    if (hoveredNode) {
        draggedNode = hoveredNode;
        playSound('click');
    }
}

function handleCanvasMouseUp() {
    draggedNode = null;
}

function highlightSkillBadge(skillId) {
    clearBadgeHighlights();
    const badges = document.querySelectorAll(`.skill-badge[data-skill="${skillId}"]`);
    badges.forEach(b => b.classList.add('highlighted'));
}

function clearBadgeHighlights() {
    document.querySelectorAll('.skill-badge').forEach(b => b.classList.remove('highlighted'));
}

// --- Interactive Terminal Simulator Logic ---
function initTerminal() {
    const input = document.getElementById('terminal-input');
    const log = document.getElementById('terminal-output');
    if (!input || !log) return;

    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const commandLine = input.value.trim();
            input.value = '';
            
            if (commandLine) {
                processTerminalCommand(commandLine, log);
            }
        }
    });

    // Sync click focus on shell body
    document.querySelector('.terminal-shell-body').addEventListener('click', () => {
        input.focus();
    });
}

function printToTerminal(text, logElement, type = '') {
    const line = document.createElement('div');
    if (type === 'cmd') {
        line.innerHTML = `<span class="prompt">visitor@anil-kumar:~$</span> ${text}`;
    } else if (type === 'error') {
        line.innerHTML = `<span style="color: var(--accent-red); font-weight: bold;">[ERROR]</span> ${text}`;
    } else if (type === 'system') {
        line.innerHTML = `<span style="color: var(--accent-purple);">//</span> ${text}`;
    } else {
        line.innerHTML = text;
    }
    logElement.appendChild(line);
    logElement.scrollTop = logElement.scrollHeight;
}

function processTerminalCommand(cmd, log) {
    printToTerminal(cmd, log, 'cmd');
    playSound('terminal');

    const parts = cmd.toLowerCase().split(' ');
    const base = parts[0];

    switch (base) {
        case 'help':
            printToTerminal('Available command registers:', log);
            printToTerminal('  <span class="cmd-highlight">about</span>       Display profile summary and specs', log);
            printToTerminal('  <span class="cmd-highlight">experience</span>  List chronological job roles', log);
            printToTerminal('  <span class="cmd-highlight">skills</span>      View categorized software skill arrays', log);
            printToTerminal('  <span class="cmd-highlight">projects</span>    Inspect developed engine systems', log);
            printToTerminal('  <span class="cmd-highlight">contact</span>     Display secure return port specifications', log);
            printToTerminal('  <span class="cmd-highlight">clear</span>       Purge terminal print logs', log);
            printToTerminal('  <span class="cmd-highlight">secret</span>      Execute easter_egg.bin payload', log);
            break;

        case 'about':
            printToTerminal('SYSTEM SPECS // ANIL KUMAR', log, 'system');
            printToTerminal('Software Developer Intern at TheC1RCLE', log);
            printToTerminal('Specialization: Backend, distributed architectures, databases, ML.', log);
            printToTerminal('Current Education: B.Tech AI & DS, IIIT Raichur (2023 - 2027)', log);
            break;

        case 'experience':
            printToTerminal('EXPERIENCE LOGS:', log, 'system');
            printToTerminal('<b>THEC1RCLE NEXTGEN PVT LTD</b> (Jun 2026 - Present)', log);
            printToTerminal('  - Scalable Web applications & Backend engineering integrations.', log);
            printToTerminal('<b>OPTIFYX TECHNOLOGY</b> (Sep 2024 - Dec 2024)', log);
            printToTerminal('  - Built support modules with REST APIs & JWT. Reduced issues by 30%.', log);
            break;

        case 'skills':
            printToTerminal('SKILLS MATRIX CONFIG:', log, 'system');
            printToTerminal('  <b>Languages:</b> JavaScript, TypeScript, Python, C++, C', log);
            printToTerminal('  <b>Frameworks:</b> Node.js, React.js, Express.js, FastAPI, Next.js, Django', log);
            printToTerminal('  <b>Databases:</b> PostgreSQL, Redis, MongoDB, MySQL, Firebase', log);
            printToTerminal('  <b>Concepts:</b> System Design, Microservices, RAG, Docker, Kubernetes, Git', log);
            break;

        case 'projects':
            printToTerminal('PROJECT INVENTORY RELEASES:', log, 'system');
            printToTerminal('  1. <b>Distributed Event Scheduling Engine</b> - Redis claims & node scale logic.', log);
            printToTerminal('  2. <b>Chatoms Chat Application</b> - Socket.io rooms, JWT security.', log);
            printToTerminal('  3. <b>RAG Document Q&A</b> - ChromaDB vector space + Gemini response models.', log);
            printToTerminal('  4. <b>Multiplayer Chess Web App</b> - Type-safe validation engine.', log);
            break;

        case 'contact':
            printToTerminal('RETURN CHANNELS:', log, 'system');
            printToTerminal('  Email: anilpython7877@gmail.com', log);
            printToTerminal('  Phone: +91 8000308517', log);
            printToTerminal('  LinkedIn: linkedin.com/in/anil-kumar', log);
            break;

        case 'clear':
            log.innerHTML = '';
            break;

        case 'secret':
            playSound('success');
            runHackerMatrixRain(log);
            break;

        default:
            playSound('error');
            printToTerminal(`Command register not recognized: '${cmd}'. Type 'help' for manual.`, log, 'error');
            break;
    }
}

// Matrix rain easter egg inside terminal
function runHackerMatrixRain(log) {
    printToTerminal('INITIALIZING ACCESS PORT... INJECTING PAYLOAD...', log, 'system');
    
    let cycles = 0;
    const matrixLines = [
        '01001101 01000001 01010100 01010010 01001001 01011000',
        'SYSTEM: ACCESS GRANTED // PORT: 8080 // SECURITY: BYPASSED',
        'DOWNLOADING SKILLS CONFIG... 100% COMPLETE',
        'CREATING DIRECT CONNECT TO IIIT RAICHUR MAINFRAME...',
        'HACKING COMPLETE. WELCOME TO THE GRID, VISITOR.'
    ];

    const interval = setInterval(() => {
        if (cycles < matrixLines.length) {
            printToTerminal(`<span style="color: var(--accent-green); font-family: var(--font-mono);">${matrixLines[cycles]}</span>`, log);
            playSound('terminal');
            cycles++;
        } else {
            clearInterval(interval);
        }
    }, 400);
}

// --- Contact Form Encryption Animation ---
function initContactForm() {
    const form = document.getElementById('cyber-contact-form');
    const feedback = document.getElementById('form-comms-log');
    const encryptingEl = document.getElementById('log-encrypting');
    const btn = document.getElementById('submit-packet-btn');
    if (!form || !feedback) return;

    form.addEventListener('submit', () => {
        playSound('success');
        btn.setAttribute('disabled', 'true');
        btn.querySelector('.btn-text').textContent = "TRANSMITTING PACKETS...";
        feedback.classList.remove('hidden');

        // Fake RSA compilation steps
        setTimeout(() => {
            encryptingEl.textContent = "RSA ENCRYPTION KEY STAGE 1... SUCCESS.";
            playSound('terminal');
        }, 1200);

        setTimeout(() => {
            encryptingEl.textContent = "ENCRYPTING: AES-GCM-256 SYMMETRIC CYPHERS APPLIED.";
            playSound('terminal');
        }, 2200);

        setTimeout(() => {
            encryptingEl.innerHTML = "STATUS: <span style='color: var(--accent-green);'>PACKETS SENT TO ANIL'S CORE GATEWAY.</span>";
            playSound('success');
            
            // Reset state
            form.reset();
            btn.removeAttribute('disabled');
            btn.querySelector('.btn-text').textContent = "INITIALIZE TRANSMISSION";
        }, 4000);
    });
}

// --- Initialization Entry Point ---
document.addEventListener('DOMContentLoaded', () => {
    // Canvas Backdrop
    initBackgroundCanvas();

    // Side widgets & ticks
    initTelemetry();

    // Sound toggle
    initSoundToggle();

    // Tab bindings
    initTabNavigation();

    // Projects selector & typing streams
    initProjectsSection();

    // Canvas skills
    initSkillsNetwork();

    // Terminal shell
    initTerminal();

    // Contact form triggers
    initContactForm();

    // Start with overview summary typing
    setTimeout(triggerTypewriter, 800);
});
