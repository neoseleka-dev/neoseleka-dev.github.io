/* =====================================================================
       PORTFOLIO PROJECT MANIFEST (neoseleka-dev)
       liveUrl embeds the deployed GitHub Pages app inside the drawer iframe.
       ===================================================================== */
    const PROJECTS = [
      {
        id: 'http-workbench',
        title: 'HTTP Client Workbench (Mini-Postman)',
        category: 'APIs & Backend',
        featured: true,
        audience: 'Senior Engineer Technical Flex',
        tagline: 'Live browser REST API client with 2-way query param sync, custom headers, JSON body validator, and cURL/fetch() export.',
        stack: ['HTML5 / CSS3', 'Vanilla JS', 'Fetch API', 'REST / JSON'],
        highlights: 'Live HTTP requests · Latency telemetry · Code export',
        liveUrl: 'https://neoseleka-dev.github.io/http-client-workbench/',
        repoUrl: 'https://github.com/neoseleka-dev/http-client-workbench',
        problem: 'Testing public and internal REST APIs during development or integration handoffs requires inspecting real status codes, headers, and timing without heavy desktop tools.',
        architecture: 'Zero-backend client-side Fetch engine with 2-way URLSearchParams synchronization, localStorage request history, and dynamic cURL/fetch code generation.',
        engineeringNotes: 'Measures round-trip latency via performance.now(), syntax-highlights JSON safely without external libraries, and gracefully handles browser CORS errors.',
        governance: 'Supports Bearer/Basic auth header injection without persisting sensitive tokens to server logs.'
      },
      {
        id: 'service-desk',
        title: 'Service Desk & Appointment Portal',
        category: 'Web Apps & Workflows',
        featured: false,
        audience: 'Citizen Intake + Staff Triage Queue',
        tagline: 'Two-sided service request and appointment booking web app with slot conflict prevention, live tracking, and staff workflow triage.',
        stack: ['HTML5 / CSS3', 'JavaScript', 'Workflow State', 'Scheduling'],
        highlights: 'Double-book lock · Live ref lookup · Staff triage queue',
        liveUrl: 'https://neoseleka-dev.github.io/service-desk-portal/',
        repoUrl: 'https://github.com/neoseleka-dev/service-desk-portal',
        problem: 'Public and internal service desks need a unified portal where users can log requests, reserve consultation slots without double-booking, and track progress.',
        architecture: 'Dual-view state architecture sharing a single normalized ticket store between the public intake form and the staff triage dashboard.',
        engineeringNotes: 'Enforces slot availability checks against active bookings before form submission and supports instant filtering by status, priority SLA, and keyword.',
        governance: 'Generates auditable reference IDs, captures triage/resolution notes, and tracks SLA priority tiers.'
      },
      {
        id: 'comms-calendar',
        title: 'Corporate Editorial & Comms Calendar',
        category: 'Communications & Intranet',
        featured: false,
        audience: 'HR & Comms Hook + Scheduling Engine',
        tagline: 'Centralized editorial schedule for public website notices, staff intranet news, and live interactive employee polls.',
        stack: ['HTML5 / CSS3', 'JavaScript', 'CMS Workflows', 'UI/UX'],
        highlights: 'Conflict detection · Live intranet preview · Interactive polls',
        liveUrl: '',
        repoUrl: 'https://github.com/neoseleka-dev/intranet-cms-hub',
        problem: 'Corporate communications teams juggle public website announcements, internal intranet updates, and digital media campaigns across departments.',
        architecture: 'State-driven editorial scheduler with channel-tagged event records, date-collision detection, and a live intranet preview renderer.',
        engineeringNotes: 'Uses deterministic date-bucket checks for same-day channel conflicts and clean DOM state reconciliation for live polls.',
        governance: 'Enforces channel ownership, scheduled go-live windows, and editorial review status before publishing.'
      },
      {
        id: 'vendor-studio',
        title: 'Service Provider Registry & Proposal Studio',
        category: 'Procurement & Peer Review',
        featured: false,
        audience: 'Vendor Database + Weighted Scoring Engine',
        tagline: 'Electronic database of web & app service providers paired with an interactive peer-review scoring matrix for quotations.',
        stack: ['Data Modeling', 'JavaScript', 'Financial Controls', 'Peer Review'],
        highlights: 'Filterable vendor DB · Weighted scoring · Auto-verdict badge',
        liveUrl: '',
        repoUrl: 'https://github.com/neoseleka-dev/proposal-review-studio',
        problem: 'Sourcing quotations and proposals from external web/app agencies requires consistent evaluation across graphic quality, functionality, cost control, and compliance.',
        architecture: 'Filterable vendor catalog joined with a weighted multi-criteria scoring model (Cost 30%, Functionality 30%, Design Quality 25%, Governance 15%).',
        engineeringNotes: 'Computes real-time weighted averages and threshold-based recommendation verdicts (Approve / Conditional / Reject).',
        governance: 'Enforces transparent financial controls, compliance status visibility, and auditable peer-review scores.'
      }
    ];

    /* ---------------- INLINE FEATURED COMMS CALENDAR + POLL ---------------- */
    const COMMS_EVENTS = [
      { id: 'ev-1', date: '2026-11-26', channel: 'Staff Intranet', owner: 'Internal Comms', title: 'Q4 Digital Services & Portal Upgrade Rollout', copy: 'Employees can now preview the updated self-service forms and submit feedback via the quick poll below.', status: 'Scheduled' },
      { id: 'ev-2', date: '2026-11-27', channel: 'Public Website', owner: 'Web Forum', title: 'Online Municipal Services Directory Refresh', copy: 'Updated mobile-first service directory with faster search and WCAG-compliant contrast.', status: 'Approved' },
      { id: 'ev-3', date: '2026-11-29', channel: 'Digital Media', owner: 'ICT & Comms', title: 'Cybersecurity & Safe Portal Usage Campaign', copy: 'Banner graphics and 3-step verification guide published across intranet and public portal.', status: 'In Review' }
    ];

    const POLL_DATA = [
      { id: 'p1', label: 'Faster self-service document downloads', votes: 18 },
      { id: 'p2', label: 'Mobile-friendly intranet news & alerts', votes: 24 },
      { id: 'p3', label: 'Centralized vendor & service directory', votes: 12 }
    ];

    const VENDORS = [
      { id: 'v-1', name: 'Apex Digital Studio', specialty: 'Web Design & UI', compliance: 'Verified', quoteZAR: 48500, scores: { cost: 85, functionality: 80, design: 92, governance: 88 } },
      { id: 'v-2', name: 'MetroStack Solutions', specialty: 'App Dev & APIs', compliance: 'Verified', quoteZAR: 62000, scores: { cost: 70, functionality: 90, design: 78, governance: 90 } },
      { id: 'v-3', name: 'BrightPixel Media', specialty: 'Digital Media', compliance: 'Pending Tax', quoteZAR: 39000, scores: { cost: 90, functionality: 62, design: 86, governance: 55 } }
    ];

    const state = {
      activeFilter: 'All',
      inlineCommsId: 'ev-1',
      drawerProjectId: null,
      drawerTab: 'live',
      vendorFilter: 'All',
      vendorSelectedId: 'v-1'
    };

    const $ = (id) => document.getElementById(id);

    function showToast(msg) {
      const t = $('toast');
      t.textContent = msg;
      t.classList.remove('hidden');
      clearTimeout(window.__toastTimer);
      window.__toastTimer = setTimeout(() => t.classList.add('hidden'), 2200);
    }

    function copyText(text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast('Copied to clipboard')).catch(() => fallbackCopy(text));
      } else {
        fallbackCopy(text);
      }
    }

    function fallbackCopy(text) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); showToast('Copied to clipboard'); } catch (e) {}
      document.body.removeChild(ta);
    }

    /* ---------------- THEME TOGGLE ---------------- */
    function initTheme() {
      let saved = 'dark';
      try { saved = localStorage.getItem('dossier_theme') || 'dark'; } catch (e) {}
      applyTheme(saved);
    }

    function applyTheme(mode) {
      const html = document.documentElement;
      if (mode === 'dark') {
        html.classList.add('dark');
        document.body.classList.add('subtle-grid-dark');
        document.body.classList.remove('subtle-grid-light');
        $('btn-theme').textContent = 'Light';
      } else {
        html.classList.remove('dark');
        document.body.classList.add('subtle-grid-light');
        document.body.classList.remove('subtle-grid-dark');
        $('btn-theme').textContent = 'Dark';
      }
      try { localStorage.setItem('dossier_theme', mode); } catch (e) {}
    }

    $('btn-theme').addEventListener('click', () => {
      applyTheme(document.documentElement.classList.contains('dark') ? 'light' : 'dark');
    });

    /* ---------------- INLINE COMMS CALENDAR ---------------- */
    function renderInlineComms() {
      const listEl = $('inline-cal-list');
      listEl.innerHTML = COMMS_EVENTS.map(ev => {
        const active = ev.id === state.inlineCommsId;
        return `
          <button type="button" data-ev="${ev.id}" class="inline-ev-btn w-full text-left p-2.5 rounded-lg border transition ${
            active
              ? 'border-emerald-500 bg-white dark:bg-slate-900 shadow-xs'
              : 'border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40 hover:border-slate-400'
          }">
            <div class="flex items-center justify-between gap-2">
              <span class="font-mono text-[10px] text-emerald-700 dark:text-emerald-400 font-semibold">${ev.channel}</span>
              <span class="font-mono text-[10px] text-slate-500">${ev.date}</span>
            </div>
            <div class="text-xs font-semibold text-slate-900 dark:text-white mt-0.5 truncate">${ev.title}</div>
          </button>
        `;
      }).join('');

      listEl.querySelectorAll('.inline-ev-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.inlineCommsId = btn.dataset.ev;
          renderInlineComms();
        });
      });

      const current = COMMS_EVENTS.find(x => x.id === state.inlineCommsId) || COMMS_EVENTS[0];
      $('inline-preview-channel').textContent = current.channel;
      $('inline-preview-date').textContent = current.date;
      $('inline-preview-title').textContent = current.title;
      $('inline-preview-copy').textContent = current.copy;

      const totalVotes = POLL_DATA.reduce((s, o) => s + o.votes, 0);
      $('inline-poll-total').textContent = `${totalVotes} votes`;
      $('inline-poll-options').innerHTML = POLL_DATA.map(opt => {
        const pct = Math.round((opt.votes / totalVotes) * 100);
        return `
          <button type="button" data-poll="${opt.id}" class="inline-poll-btn w-full text-left p-1.5 rounded border border-slate-200 dark:border-slate-800 hover:border-emerald-500 transition space-y-1">
            <div class="flex justify-between text-[11px]">
              <span class="text-slate-700 dark:text-slate-200 truncate pr-2">${opt.label}</span>
              <span class="font-mono text-emerald-700 dark:text-emerald-400 font-semibold shrink-0">${pct}%</span>
            </div>
            <div class="w-full h-1 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div class="h-full bg-emerald-500 rounded-full" style="width:${pct}%"></div>
            </div>
          </button>
        `;
      }).join('');

      $('inline-poll-options').querySelectorAll('.inline-poll-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const item = POLL_DATA.find(x => x.id === btn.dataset.poll);
          item.votes += 1;
          showToast('Poll vote recorded');
          renderInlineComms();
        });
      });
    }

    /* ---------------- FILTER & DEMO CATALOG ---------------- */
    function renderFilters() {
      const cats = ['All', ...new Set(PROJECTS.map(p => p.category))];
      $('filter-bar').innerHTML = cats.map(c => `
        <button type="button" data-cat="${c}" class="cat-btn px-3 py-1.5 text-xs font-mono rounded-lg border transition ${
          state.activeFilter === c
            ? 'bg-slate-900 dark:bg-emerald-500 text-white dark:text-slate-950 border-slate-900 dark:border-emerald-500 font-semibold'
            : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
        }">${c}</button>
      `).join('');

      $('filter-bar').querySelectorAll('.cat-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.activeFilter = btn.dataset.cat;
          renderFilters();
          renderDemoGrid();
        });
      });
    }

    function renderDemoGrid() {
      const list = state.activeFilter === 'All'
        ? PROJECTS
        : PROJECTS.filter(p => p.category === state.activeFilter);

      $('demo-grid').innerHTML = list.map(p => `
        <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-5 shadow-sm hover:border-emerald-500/60 dark:hover:border-emerald-500/50 transition flex flex-col justify-between gap-4">
          <div class="space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <span class="font-mono text-[10px] uppercase px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-emerald-400 font-semibold">
                ${p.category}
              </span>
              <span class="font-mono text-[10px] text-slate-500 dark:text-slate-400">${p.audience}</span>
            </div>
            <h3 class="text-base font-bold text-slate-900 dark:text-white">${p.title}</h3>
            <p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">${p.tagline}</p>
            <div class="font-mono text-[11px] text-emerald-700 dark:text-emerald-400 pt-1">${p.highlights}</div>
          </div>

          <div class="space-y-3 pt-3 border-t border-slate-200 dark:border-slate-800">
            <div class="flex flex-wrap gap-1">
              ${p.stack.map(s => `<span class="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300">${s}</span>`).join('')}
            </div>
            <div class="flex items-center gap-2">
              <button type="button" data-open="${p.id}" data-tab="live" class="open-drawer-btn flex-1 py-2 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-emerald-500 text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-emerald-400 transition">
                &#9654; Launch Live Product
              </button>
              <button type="button" data-open="${p.id}" data-tab="arch" class="open-drawer-btn px-3 py-2 text-xs font-mono rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition">
                Tech Specs
              </button>
            </div>
          </div>
        </article>
      `).join('');

      $('demo-grid').querySelectorAll('.open-drawer-btn').forEach(btn => {
        btn.addEventListener('click', () => openDrawer(btn.dataset.open, btn.dataset.tab));
      });
    }

    /* ---------------- SLIDE-OVER DRAWER ---------------- */
    function openDrawer(projectId, tab = 'live') {
      state.drawerProjectId = projectId;
      state.drawerTab = tab;
      $('drawer-backdrop').classList.remove('hidden');
      renderDrawer();
    }

    function closeDrawer() {
      $('drawer-backdrop').classList.add('hidden');
      state.drawerProjectId = null;
    }

    function renderDrawer() {
      const p = PROJECTS.find(x => x.id === state.drawerProjectId);
      if (!p) return;

      $('drawer-category').textContent = p.category;
      $('drawer-audience').textContent = p.audience;
      $('drawer-title').textContent = p.title;

      const isLive = state.drawerTab === 'live';
      $('tab-live').className = isLive
        ? 'px-3.5 py-2 text-xs font-semibold border-b-2 border-emerald-500 text-emerald-700 dark:text-emerald-400'
        : 'px-3.5 py-2 text-xs font-semibold border-b-2 border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200';
      $('tab-arch').className = !isLive
        ? 'px-3.5 py-2 text-xs font-semibold border-b-2 border-emerald-500 text-emerald-700 dark:text-emerald-400'
        : 'px-3.5 py-2 text-xs font-semibold border-b-2 border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200';

      if (!isLive) {
        $('drawer-body').innerHTML = `
          <div class="space-y-4 text-xs sm:text-sm">
            <div class="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs text-emerald-800 dark:text-emerald-300">
              <strong>For Technical Reviewers &amp; Senior Engineers:</strong> Below are the system boundaries, state architecture, and governance controls implemented in this demo.
            </div>
            <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-1.5">
              <div class="font-mono text-[10px] uppercase text-emerald-700 dark:text-emerald-400 font-bold">01 / Business Problem</div>
              <p class="text-slate-700 dark:text-slate-300 leading-relaxed">${p.problem}</p>
            </div>
            <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-1.5">
              <div class="font-mono text-[10px] uppercase text-emerald-700 dark:text-emerald-400 font-bold">02 / Architecture &amp; Engineering Notes</div>
              <p class="text-slate-700 dark:text-slate-300 leading-relaxed">${p.architecture}</p>
              <p class="text-slate-600 dark:text-slate-400 text-xs pt-1">${p.engineeringNotes}</p>
            </div>
            <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-1.5">
              <div class="font-mono text-[10px] uppercase text-emerald-700 dark:text-emerald-400 font-bold">03 / Governance, Risk &amp; Quality Controls</div>
              <p class="text-slate-700 dark:text-slate-300 leading-relaxed">${p.governance}</p>
            </div>
            <div class="rounded-xl border border-slate-200 dark:border-slate-800 p-4 flex flex-wrap items-center justify-between gap-3">
              <div class="flex flex-wrap gap-1.5">
                ${p.stack.map(s => `<span class="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">${s}</span>`).join('')}
              </div>
              <a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-emerald-500 text-white dark:text-slate-950 hover:opacity-90 transition">
                View GitHub Repo &#8599;
              </a>
            </div>
          </div>
        `;
        return;
      }

      if (p.liveUrl) {
        $('drawer-body').innerHTML = `
          <div class="space-y-3 h-full flex flex-col">
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5">
              <span class="font-mono text-[11px] text-slate-600 dark:text-slate-400 truncate">${p.liveUrl}</span>
              <div class="flex items-center gap-2 shrink-0">
                <a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 font-mono text-[11px] rounded bg-emerald-600 text-white hover:bg-emerald-500">
                  Open Fullscreen &#8599;
                </a>
                <a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 font-mono text-[11px] rounded border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800">
                  Source Code
                </a>
              </div>
            </div>
            <iframe src="${p.liveUrl}" title="${p.title}" class="w-full flex-1 min-h-[520px] rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950"></iframe>
          </div>
        `;
      } else if (p.id === 'comms-calendar') {
        renderDrawerComms();
      } else if (p.id === 'vendor-studio') {
        renderDrawerVendor();
      }
    }

    function renderDrawerComms() {
      const totalVotes = POLL_DATA.reduce((s, o) => s + o.votes, 0);
      $('drawer-body').innerHTML = `
        <div class="space-y-5">
          <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-3">
            <div class="font-mono text-[11px] uppercase font-bold text-emerald-700 dark:text-emerald-400">Schedule New Corporate Notice</div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <input id="cm-title" type="text" placeholder="Notice title (e.g. Tariff Portal Update)" class="sm:col-span-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2" />
              <select id="cm-channel" class="text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2">
                <option value="Staff Intranet">Staff Intranet</option>
                <option value="Public Website">Public Website</option>
                <option value="Digital Media">Digital Media</option>
              </select>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <input id="cm-date" type="date" value="2026-11-28" class="text-xs font-mono rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5" />
              <button id="cm-add" type="button" class="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-emerald-500 text-white dark:text-slate-950">
                + Add to Editorial Schedule
              </button>
              <span class="text-[11px] text-slate-500">Auto-checks same-day channel conflicts</span>
            </div>
          </div>

          <div class="space-y-2">
            <div class="font-mono text-[11px] uppercase font-bold text-slate-500">Active Editorial Calendar (${COMMS_EVENTS.length} items)</div>
            ${COMMS_EVENTS.map(ev => `
              <div class="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div class="flex items-center gap-2">
                    <span class="font-mono text-[10px] px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 font-semibold">${ev.channel}</span>
                    <span class="font-mono text-[10px] text-slate-500">${ev.date}</span>
                  </div>
                  <div class="text-xs font-bold text-slate-900 dark:text-white mt-1">${ev.title}</div>
                </div>
                <span class="font-mono text-[10px] px-2 py-1 rounded border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300">${ev.status}</span>
              </div>
            `).join('')}
          </div>

          <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-2.5">
            <div class="flex items-center justify-between">
              <span class="font-mono text-[11px] uppercase font-bold text-emerald-700 dark:text-emerald-400">Live Intranet Staff Poll</span>
              <span class="font-mono text-[11px] text-slate-500">${totalVotes} responses</span>
            </div>
            ${POLL_DATA.map(opt => {
              const pct = Math.round((opt.votes / totalVotes) * 100);
              return `
                <button type="button" data-poll="${opt.id}" class="dr-poll-btn w-full text-left p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-500 transition space-y-1">
                  <div class="flex justify-between text-xs">
                    <span class="font-medium">${opt.label}</span>
                    <span class="font-mono text-emerald-700 dark:text-emerald-400 font-semibold">${pct}%</span>
                  </div>
                  <div class="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div class="h-full bg-emerald-500 rounded-full" style="width:${pct}%"></div>
                  </div>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `;

      $('cm-add').addEventListener('click', () => {
        const title = $('cm-title').value.trim();
        const channel = $('cm-channel').value;
        const date = $('cm-date').value;
        if (!title) { showToast('Enter a notice title first'); return; }
        const conflict = COMMS_EVENTS.some(e => e.date === date && e.channel === channel);
        COMMS_EVENTS.unshift({
          id: 'ev-' + Date.now(),
          date,
          channel,
          owner: 'Web & Comms',
          title,
          copy: 'Newly scheduled editorial item ready for intranet & portal preview.',
          status: conflict ? 'Conflict Flagged' : 'Scheduled'
        });
        showToast(conflict ? 'Added with same-day channel conflict flag!' : 'Notice scheduled cleanly');
        renderInlineComms();
        renderDrawerComms();
      });

      $('drawer-body').querySelectorAll('.dr-poll-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const item = POLL_DATA.find(x => x.id === btn.dataset.poll);
          item.votes += 1;
          showToast('Vote recorded');
          renderInlineComms();
          renderDrawerComms();
        });
      });
    }

    function renderDrawerVendor() {
      const specs = ['All', 'Web Design & UI', 'App Dev & APIs', 'Digital Media'];
      const filtered = state.vendorFilter === 'All' ? VENDORS : VENDORS.filter(v => v.specialty === state.vendorFilter);
      const active = VENDORS.find(v => v.id === state.vendorSelectedId) || VENDORS[0];

      const weighted = Math.round(
        active.scores.cost * 0.30 +
        active.scores.functionality * 0.30 +
        active.scores.design * 0.25 +
        active.scores.governance * 0.15
      );
      const verdict = weighted >= 75
        ? { text: 'RECOMMEND APPROVAL', cls: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/30' }
        : weighted >= 60
          ? { text: 'CONDITIONAL / CLARIFY', cls: 'bg-amber-500/15 text-amber-700 dark:text-amber-400 border-amber-500/30' }
          : { text: 'REJECT / NON-COMPLIANT', cls: 'bg-rose-500/15 text-rose-700 dark:text-rose-400 border-rose-500/30' };

      $('drawer-body').innerHTML = `
        <div class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="font-mono text-[11px] uppercase font-bold text-slate-500">Electronic Service Provider Database</div>
            <div class="flex flex-wrap gap-1">
              ${specs.map(sp => `
                <button type="button" data-sp="${sp}" class="v-filter px-2 py-1 text-[10px] font-mono rounded border ${
                  state.vendorFilter === sp
                    ? 'bg-slate-900 dark:bg-emerald-500 text-white dark:text-slate-950 border-transparent font-semibold'
                    : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }">${sp}</button>
              `).join('')}
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            ${filtered.map(v => `
              <button type="button" data-vid="${v.id}" class="v-select text-left p-3 rounded-xl border transition ${
                v.id === active.id
                  ? 'border-emerald-500 bg-emerald-500/10'
                  : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950'
              }">
                <div class="text-xs font-bold text-slate-900 dark:text-white">${v.name}</div>
                <div class="text-[11px] text-slate-500 mt-0.5">${v.specialty}</div>
                <div class="flex items-center justify-between mt-2 font-mono text-[10px]">
                  <span>R ${v.quoteZAR.toLocaleString()}</span>
                  <span class="${v.compliance === 'Verified' ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}">${v.compliance}</span>
                </div>
              </button>
            `).join('')}
          </div>

          <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
              <div>
                <div class="font-mono text-[10px] uppercase font-bold text-emerald-700 dark:text-emerald-400">Proposal Peer Review Matrix</div>
                <h4 class="text-sm font-bold text-slate-900 dark:text-white">${active.name} — Quote R ${active.quoteZAR.toLocaleString()}</h4>
              </div>
              <div class="flex items-center gap-2">
                <span class="font-mono text-lg font-extrabold text-slate-900 dark:text-white">${weighted}/100</span>
                <span class="font-mono text-[10px] px-2.5 py-1 rounded border font-bold ${verdict.cls}">${verdict.text}</span>
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              ${[
                ['cost', 'Financial & Cost Control (30%)'],
                ['functionality', 'Technical Functionality (30%)'],
                ['design', 'Graphic & UI Design Quality (25%)'],
                ['governance', 'Governance & Compliance (15%)']
              ].map(([k, label]) => `
                <label class="block space-y-1">
                  <div class="flex justify-between font-mono text-[11px]">
                    <span class="text-slate-700 dark:text-slate-300">${label}</span>
                    <span class="font-bold text-emerald-700 dark:text-emerald-400">${active.scores[k]}%</span>
                  </div>
                  <input type="range" min="0" max="100" value="${active.scores[k]}" data-score="${k}" class="v-slider w-full accent-emerald-500" />
                </label>
              `).join('')}
            </div>
          </div>
        </div>
      `;

      $('drawer-body').querySelectorAll('.v-filter').forEach(btn => {
        btn.addEventListener('click', () => { state.vendorFilter = btn.dataset.sp; renderDrawerVendor(); });
      });
      $('drawer-body').querySelectorAll('.v-select').forEach(btn => {
        btn.addEventListener('click', () => { state.vendorSelectedId = btn.dataset.vid; renderDrawerVendor(); });
      });
      $('drawer-body').querySelectorAll('.v-slider').forEach(slider => {
        slider.addEventListener('input', (e) => {
          active.scores[e.target.dataset.score] = Number(e.target.value);
          renderDrawerVendor();
        });
      });
    }

    /* ---------------- GLOBAL LISTENERS ---------------- */
    $('btn-hero-launch').addEventListener('click', () => openDrawer('http-workbench', 'live'));
    $('btn-open-featured-drawer').addEventListener('click', () => openDrawer('comms-calendar', 'live'));
    $('btn-drawer-close').addEventListener('click', closeDrawer);
    $('drawer-backdrop').addEventListener('click', (e) => {
      if (e.target === $('drawer-backdrop')) closeDrawer();
    });

    $('tab-live').addEventListener('click', () => { state.drawerTab = 'live'; renderDrawer(); });
    $('tab-arch').addEventListener('click', () => { state.drawerTab = 'arch'; renderDrawer(); });

    $('btn-contact-open').addEventListener('click', () => $('contact-modal').classList.remove('hidden'));
    $('btn-footer-contact').addEventListener('click', () => $('contact-modal').classList.remove('hidden'));
    $('btn-contact-close').addEventListener('click', () => $('contact-modal').classList.add('hidden'));
    $('contact-modal').addEventListener('click', (e) => {
      if (e.target === $('contact-modal')) $('contact-modal').classList.add('hidden');
    });

    document.querySelectorAll('.copy-btn').forEach(btn => {
      btn.addEventListener('click', () => copyText(btn.dataset.copy));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeDrawer();
        $('contact-modal').classList.add('hidden');
      }
    });

    /* ---------------- INIT ---------------- */
    initTheme();
    renderInlineComms();
    renderFilters();
    renderDemoGrid();
