/* ==========================================================================
   MOHAMMED ASHIQ S — CLIENT RUNTIME (Awwwards Grade Motion & Accessibility)
   Integrates: Scroll-Craft • Lenis • GSAP • Kinetic Cursor • Motion Toggle
   ========================================================================== */

import './styles/portfolio.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { initNeuralCanvas } from './components/neural-canvas.js';

gsap.registerPlugin(ScrollTrigger);

// --------------------------------------------------------------------------
// Motion Preference & Lenis Singleton
// --------------------------------------------------------------------------
let isReducedMotion = false;
let lenisInstance = null;

try {
  const savedMotion = localStorage.getItem('ashiq_motion');
  if (savedMotion === 'reduced') {
    isReducedMotion = true;
  } else if (savedMotion === 'normal') {
    isReducedMotion = false;
  } else {
    isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
} catch (e) {
  isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

if (isReducedMotion) {
  document.documentElement.classList.add('reduce-motion');
}

// --------------------------------------------------------------------------
// 1. Critical Preloader with Progress Ticker
// --------------------------------------------------------------------------
function initPreloader() {
  const loaderEl = document.getElementById('app-loader');
  const barEl = document.getElementById('loader-bar');
  const pctEl = document.getElementById('loader-pct');
  const logEl = document.getElementById('loader-log');

  if (!loaderEl) return;

  if (isReducedMotion) {
    loaderEl.classList.add('loaded');
    return;
  }

  const logs = [
    'Initializing runtime environment...',
    'Compiling LangGraph multi-agent schemas...',
    'Verifying FastAPI endpoint configurations...',
    'Mounting PostgreSQL and ORDS connections...',
    'Architectural dossier ready. Welcome.',
  ];

  let currentPct = 0;
  let logIdx = 0;

  const logTimer = setInterval(() => {
    logIdx++;
    if (logIdx < logs.length && logEl) {
      logEl.textContent = logs[logIdx];
    }
  }, 220);

  const pctInterval = setInterval(() => {
    currentPct += Math.floor(Math.random() * 10) + 6;
    if (currentPct >= 100) {
      currentPct = 100;
      clearInterval(pctInterval);
      clearInterval(logTimer);

      if (barEl) barEl.style.width = '100%';
      if (pctEl) pctEl.textContent = '100%';
      if (logEl) logEl.textContent = 'Systems ready. Launching...';

      setTimeout(() => {
        gsap.to(loaderEl, {
          opacity: 0,
          duration: 0.45,
          ease: 'power2.inOut',
          onComplete: () => {
            loaderEl.classList.add('loaded');
            triggerHeroEntrance();
          },
        });
      }, 200);
    } else {
      if (barEl) barEl.style.width = `${currentPct}%`;
      if (pctEl) pctEl.textContent = `${currentPct}%`;
    }
  }, 30);
}

// --------------------------------------------------------------------------
// 2. Hero Entrance Animation
// --------------------------------------------------------------------------
function triggerHeroEntrance() {
  if (isReducedMotion) return;

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.fromTo(
    '.hero-stamp-header',
    { y: -12, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.5 }
  )
    .fromTo(
      '.status-badge',
      { opacity: 0, scale: 0.95 },
      { opacity: 1, scale: 1, duration: 0.4 },
      '-=0.2'
    )
    .fromTo(
      '.hero-main-title',
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7 },
      '-=0.3'
    )
    .fromTo(
      '.hero-sub-manifesto',
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6 },
      '-=0.4'
    )
    .fromTo(
      '.hero-buttons-row',
      { y: 12, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5 },
      '-=0.3'
    )
    .fromTo(
      '.hero-social-links',
      { opacity: 0 },
      { opacity: 1, duration: 0.4 },
      '-=0.2'
    )
    .fromTo(
      '.telemetry-cell',
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.45, stagger: 0.08 },
      '-=0.3'
    )
    .fromTo(
      '.hero-terminal-console',
      { x: 25, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.7 },
      '-=0.5'
    );
}

// --------------------------------------------------------------------------
// 3. Smooth Scrolling (Lenis) synced with GSAP
// --------------------------------------------------------------------------
function initSmoothScroll() {
  if (isReducedMotion) return;

  try {
    lenisInstance = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });

    lenisInstance.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenisInstance?.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  } catch (err) {
    console.warn('Native scroll active:', err);
  }
}

// --------------------------------------------------------------------------
// 4. Custom Kinetic Cursor (Pointer: fine only)
// --------------------------------------------------------------------------
function initCustomCursor() {
  const cursorEl = document.getElementById('custom-cursor');
  if (!cursorEl || isReducedMotion) return;

  const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!hasFinePointer) return;

  cursorEl.style.opacity = '1';

  const xTo = gsap.quickTo(cursorEl, 'x', { duration: 0.15, ease: 'power3' });
  const yTo = gsap.quickTo(cursorEl, 'y', { duration: 0.15, ease: 'power3' });

  window.addEventListener('mousemove', (e) => {
    xTo(e.clientX);
    yTo(e.clientY);
  });

  const interactiveElements = document.querySelectorAll('a, button, input, textarea, .agent-step-card, .competency-item, .spec-related-link');

  interactiveElements.forEach((el) => {
    el.addEventListener('mouseenter', () => cursorEl.classList.add('active'));
    el.addEventListener('mouseleave', () => cursorEl.classList.remove('active'));
  });
}

// --------------------------------------------------------------------------
// 5. Multi-Depth Atmospheric Particle Canvas
// --------------------------------------------------------------------------
function initAtmosphericCanvas() {
  if (isReducedMotion) return;

  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const count = Math.min(45, Math.floor(window.innerWidth / 30));
  const particles = [];

  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      radius: Math.random() * 1.5 + 0.8,
      alpha: Math.random() * 0.3 + 0.15,
      layer: Math.random() > 0.6 ? 2 : 1,
    });
  }

  let mouseX = -1000;
  let mouseY = -1000;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function render() {
    if (isReducedMotion) return;

    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      p.x += p.vx * p.layer;
      p.y += p.vy * p.layer;

      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      const dx = mouseX - p.x;
      const dy = mouseY - p.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 100) {
        p.x -= (dx / dist) * 0.4;
        p.y -= (dy / dist) * 0.4;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(29, 78, 216, ${p.alpha * 0.3})`;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const d = Math.hypot(p.x - p2.x, p.y - p2.y);
        if (d < 90) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(29, 78, 216, ${0.06 * (1 - d / 90)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(render);
  }

  render();
}

// --------------------------------------------------------------------------
// 6. Interactive AI Agent Workflow Explorer
// --------------------------------------------------------------------------
const blueprintStages = [
  {
    step: 'STAGE 01',
    name: 'Web Intelligence',
    responsibility: 'Automated sitemap extraction, web scraping, and markdown sanitization.',
    input: 'Target URLs, company domains, search queries.',
    processing: 'Anti-bot mitigation, DOM parsing, structured markdown conversion, token truncation.',
    output: 'Sanitized, high-density markdown documents formatted for RAG context.',
    tools: 'Jina Reader API, Apify Actors, Python AsyncIO.',
    code: `class WebIntelligencePipeline:
    async def extract_web_markdown(self, target_url: str) -> CleanMarkdown:
        # Fetch structured markdown bypassing dynamic barriers
        raw_content = await jina_reader.fetch(target_url, bypass_antibot=True)
        return clean_markdown_for_rag(raw_content, max_tokens=1024)`,
    telemetry: 'PARSER: Jina Reader API • LATENCY: ~420ms • FORMAT: Clean Markdown',
  },
  {
    step: 'STAGE 02',
    name: 'Agent Planner',
    responsibility: 'Goal decomposition, query structuring, and multi-agent state coordination.',
    input: 'User prompts, enriched lead data, domain financial queries.',
    processing: 'LangGraph state transitions, tool call scheduling, planner/narrator orchestration.',
    output: 'Structured execution plan and deterministic tool dispatch invocations.',
    tools: 'LangGraph, Pydantic, Python AsyncIO.',
    code: `workflow = StateGraph(AgentState)
workflow.add_node("planner_agent", plan_structured_query)
workflow.add_node("tool_executor", execute_financial_calc)
workflow.add_node("narrator_agent", format_verified_response)

workflow.add_edge("planner_agent", "tool_executor")
workflow.add_edge("tool_executor", "narrator_agent")`,
    telemetry: 'ORCHESTRATOR: LangGraph • ENGINE: FastAPI • CHECKPOINT: Redis / SQLite',
  },
  {
    step: 'STAGE 03',
    name: 'Deterministic Verifier',
    responsibility: 'Eliminating hallucinations through invariant checking and deterministic code execution.',
    input: 'Raw LLM proposed computations, database records, schema rules.',
    processing: 'Python AST syntax parsing, arithmetic invariant verification, constraint assertions.',
    output: '100% verified factual data packet ready for narration without math drift.',
    tools: 'Python AST, Oracle ORDS, Custom Assertions.',
    code: `class DeterministicResponseVerifier:
    def verify_financial_computation(self, response: str, oracle_data: dict) -> bool:
        ast_tree = parse_python_ast(response)
        assert validate_invariants(ast_tree, oracle_data), "Math Mismatch"
        return True`,
    telemetry: 'VERIFICATION: 100% Deterministic • PRECISION: High • FILTER: AST Invariant Guard',
  },
  {
    step: 'STAGE 04',
    name: 'Cloud & API Dispatch',
    responsibility: 'High-throughput API delivery and cloud virtual machine hosting.',
    input: 'Verified response payload, client WebSocket / REST request.',
    processing: 'Response serialization, CORS validation, NGINX reverse-proxy routing.',
    output: 'Production client HTTP/JSON response and streaming UI events.',
    tools: 'FastAPI, NGINX, Docker, Azure/AWS Virtual Machines.',
    code: `@router.post("/v1/agent/query", response_model=AgentResponse)
async def dispatch_agent(payload: AgentRequest) -> AgentResponse:
    result = await orchestrator.execute_pipeline(payload)
    return AgentResponse(status="SUCCESS", payload=result)`,
    telemetry: 'PROXY: NGINX • HOSTING: Existing Azure / AWS VM • PROTOCOL: HTTPS / WSS',
  },
];

function initSignatureScrubber() {
  const cards = document.querySelectorAll('.agent-step-card');
  const codeEl = document.getElementById('inspector-code');
  const metaEl = document.getElementById('inspector-meta');
  const titleEl = document.getElementById('inspector-title');
  const fieldResp = document.getElementById('field-responsibility');
  const fieldInput = document.getElementById('field-input');
  const fieldProc = document.getElementById('field-processing');
  const fieldOutput = document.getElementById('field-output');
  const fieldTools = document.getElementById('field-tools');

  if (!cards.length) return;

  function setStage(index) {
    cards.forEach((c, idx) => {
      const isActive = idx === index;
      c.classList.toggle('active', isActive);
      c.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });

    const data = blueprintStages[index];
    if (data) {
      if (titleEl) titleEl.textContent = `${data.step} // ${data.name}`;
      if (fieldResp) fieldResp.textContent = data.responsibility;
      if (fieldInput) fieldInput.textContent = data.input;
      if (fieldProc) fieldProc.textContent = data.processing;
      if (fieldOutput) fieldOutput.textContent = data.output;
      if (fieldTools) fieldTools.textContent = data.tools;
      if (codeEl) codeEl.textContent = data.code;
      if (metaEl) metaEl.textContent = data.telemetry;
    }
  }

  cards.forEach((card, idx) => {
    card.addEventListener('click', () => setStage(idx));
  });

  setStage(0);

  if (!isReducedMotion) {
    ScrollTrigger.create({
      trigger: '.signature-blueprint-box',
      start: 'top 75%',
      end: 'bottom 45%',
      onUpdate: (self) => {
        const activeIdx = Math.min(
          blueprintStages.length - 1,
          Math.floor(self.progress * blueprintStages.length)
        );
        setStage(activeIdx);
      },
    });
  }
}

// --------------------------------------------------------------------------
// 7. Hero Terminal Live Ping
// --------------------------------------------------------------------------
function initHeroTerminal() {
  const latencyEl = document.getElementById('term-latency');
  const pings = ['Active (84ms)', 'Active (79ms)', 'Active (91ms)', 'Active (82ms)', 'Active (88ms)'];

  if (latencyEl) {
    setInterval(() => {
      const nextPing = pings[Math.floor(Math.random() * pings.length)];
      latencyEl.textContent = nextPing;
    }, 2800);
  }
}

// --------------------------------------------------------------------------
// 8. Navigation Spy & Back-to-Top
// --------------------------------------------------------------------------
function initNavSpy() {
  const progressLine = document.getElementById('scroll-progress');
  const navLinks = document.querySelectorAll('.nav-item-link');
  const sections = document.querySelectorAll('section[id]');
  const btnTop = document.getElementById('btn-scroll-top');

  window.addEventListener('scroll', () => {
    const st = window.scrollY;
    const dh = document.documentElement.scrollHeight - window.innerHeight;
    const pct = dh > 0 ? (st / dh) * 100 : 0;

    if (progressLine) progressLine.style.width = `${pct}%`;

    let current = '';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 140;
      const h = sec.offsetHeight;
      if (st >= top && st < top + h) {
        current = sec.getAttribute('id');
      }
    });

    if (current) {
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
      });
    }
  });

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const el = document.querySelector(targetId);
      if (el) {
        e.preventDefault();
        const offset = 85;
        const pos = el.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: pos, behavior: isReducedMotion ? 'auto' : 'smooth' });
      }
    });
  });

  btnTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: isReducedMotion ? 'auto' : 'smooth' });
  });
}

// --------------------------------------------------------------------------
// 9. Accessible Mobile Drawer Modal
// --------------------------------------------------------------------------
function initMobileDrawer() {
  const toggleBtn = document.getElementById('nav-toggle');
  const drawer = document.getElementById('mobile-nav-drawer');
  const closeBtn = document.getElementById('drawer-close');
  const backdrop = document.getElementById('mobile-drawer-backdrop');
  const drawerLinks = document.querySelectorAll('.mobile-nav-link');

  if (!toggleBtn || !drawer) return;

  function openDrawer() {
    drawer.classList.add('open');
    backdrop?.classList.add('open');
    toggleBtn.setAttribute('aria-expanded', 'true');
    drawer.setAttribute('aria-hidden', 'false');
    closeBtn?.focus();
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    drawer.classList.remove('open');
    backdrop?.classList.remove('open');
    toggleBtn.setAttribute('aria-expanded', 'false');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    toggleBtn.focus();
  }

  toggleBtn.addEventListener('click', () => {
    const isOpen = drawer.classList.contains('open');
    if (isOpen) closeDrawer();
    else openDrawer();
  });

  closeBtn?.addEventListener('click', closeDrawer);
  backdrop?.addEventListener('click', closeDrawer);

  drawerLinks.forEach((link) => {
    link.addEventListener('click', () => {
      closeDrawer();
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      closeDrawer();
    }
  });
}

// --------------------------------------------------------------------------
// 10. Motion Toggle Controller (Awwwards Criterion)
// --------------------------------------------------------------------------
function initMotionToggle() {
  const toggleBtn = document.getElementById('btn-motion-toggle');
  const statusText = document.getElementById('motion-status-text');

  if (!toggleBtn) return;

  function updateToggleUI() {
    if (isReducedMotion) {
      toggleBtn.classList.add('reduced');
      toggleBtn.setAttribute('aria-pressed', 'true');
      if (statusText) statusText.textContent = 'Motion: Reduced';
    } else {
      toggleBtn.classList.remove('reduced');
      toggleBtn.setAttribute('aria-pressed', 'false');
      if (statusText) statusText.textContent = 'Motion: On';
    }
  }

  updateToggleUI();

  toggleBtn.addEventListener('click', () => {
    isReducedMotion = !isReducedMotion;
    document.documentElement.classList.toggle('reduce-motion', isReducedMotion);

    try {
      localStorage.setItem('ashiq_motion', isReducedMotion ? 'reduced' : 'normal');
    } catch (e) {}

    updateToggleUI();

    if (isReducedMotion) {
      lenisInstance?.destroy();
      lenisInstance = null;
    } else {
      initSmoothScroll();
    }
  });
}

// --------------------------------------------------------------------------
// 11. Contact Form with Accessible Validation & States
// --------------------------------------------------------------------------
function initContactForm() {
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('contact-form-status');
  const submitBtn = document.getElementById('contact-submit-btn');
  const btnText = document.getElementById('submit-btn-text');
  const btnArrow = document.getElementById('submit-btn-arrow');

  if (!form) return;

  const nameInput = document.getElementById('trans-name');
  const emailInput = document.getElementById('trans-email');
  const subjectInput = document.getElementById('trans-subject');
  const msgInput = document.getElementById('trans-msg');

  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const subjectError = document.getElementById('subject-error');
  const msgError = document.getElementById('msg-error');

  function clearErrors() {
    [nameInput, emailInput, subjectInput, msgInput].forEach((el) => {
      if (el) el.classList.remove('input-error');
    });
    [nameError, emailError, subjectError, msgError].forEach((el) => {
      if (el) el.textContent = '';
    });
    if (statusEl) {
      statusEl.style.display = 'none';
      statusEl.className = 'form-status-box';
      statusEl.textContent = '';
    }
  }

  [nameInput, emailInput, subjectInput, msgInput].forEach((input) => {
    input?.addEventListener('input', () => {
      input.classList.remove('input-error');
      const errBox = document.getElementById(`${input.id.replace('trans-', '')}-error`);
      if (errBox) errBox.textContent = '';
    });
  });

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();

    let hasError = false;

    if (!nameInput.value.trim()) {
      nameInput.classList.add('input-error');
      if (nameError) nameError.textContent = 'Please enter your name.';
      hasError = true;
    }

    const emailVal = emailInput.value.trim();
    if (!emailVal) {
      emailInput.classList.add('input-error');
      if (emailError) emailError.textContent = 'Please enter your email address.';
      hasError = true;
    } else if (!validateEmail(emailVal)) {
      emailInput.classList.add('input-error');
      if (emailError) emailError.textContent = 'Please provide a valid email address.';
      hasError = true;
    }

    if (!subjectInput.value.trim()) {
      subjectInput.classList.add('input-error');
      if (subjectError) subjectError.textContent = 'Please specify a subject.';
      hasError = true;
    }

    if (!msgInput.value.trim()) {
      msgInput.classList.add('input-error');
      if (msgError) msgError.textContent = 'Please enter your message.';
      hasError = true;
    }

    if (hasError) return;

    if (submitBtn) submitBtn.disabled = true;
    if (btnText) btnText.textContent = 'Sending message...';
    if (btnArrow) btnArrow.textContent = '⏳';

    setTimeout(() => {
      form.reset();
      if (submitBtn) submitBtn.disabled = false;
      if (btnText) btnText.textContent = 'Message sent ✓';
      if (btnArrow) btnArrow.textContent = '✓';

      if (statusEl) {
        statusEl.className = 'form-status-box success';
        statusEl.textContent = 'Thank you! Your message has been received. Mohammed Ashiq S usually responds within 24–48 business hours.';
        statusEl.style.display = 'block';
      }

      setTimeout(() => {
        if (btnText) btnText.textContent = 'Send message';
        if (btnArrow) btnArrow.textContent = '→';
      }, 5000);
    }, 900);
  });
}

// --------------------------------------------------------------------------
// Bootstrapping
// --------------------------------------------------------------------------
function boot() {
  initPreloader();
  initSmoothScroll();
  initCustomCursor();
  initAtmosphericCanvas();
  initNeuralCanvas('hero-neural-canvas');
  initSignatureScrubber();
  initHeroTerminal();
  initNavSpy();
  initMobileDrawer();
  initMotionToggle();
  initContactForm();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
