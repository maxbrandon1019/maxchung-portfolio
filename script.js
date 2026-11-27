/**
 * MAX — INFORMATION SYSTEMS & DATA STUDIO
 * Dual Theme Engine (White / Black Theme), Interactive Simulators, Terminal CLI, Dossier Modal
 * Zero external libraries · Pure Vanilla JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {

  // =========================================================================
  // 1. Dual Theme Engine (Light / Dark Mode with Persistence)
  // =========================================================================
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const themeModeLabel = document.getElementById('themeModeLabel');

  function getPreferredTheme() {
    const saved = localStorage.getItem('max_theme');
    if (saved) return saved;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('max_theme', theme);

    // Update meta theme-color
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#090A0F' : '#F8F7F4');
    }

    if (themeModeLabel) {
      // Show opposite theme as invitation
      themeModeLabel.textContent = theme === 'dark' ? 'Light' : 'Dark';
    }

    window.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme } }));
  }

  // Initialize Theme
  const currentTheme = getPreferredTheme();
  applyTheme(currentTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const active = document.documentElement.getAttribute('data-theme') || 'dark';
      const nextTheme = active === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
    });
  }


  // =========================================================================
  // 2. Live Telemetry Clock (UTC+8 Malaysia Time) & Year
  // =========================================================================
  const liveClockEl = document.getElementById('liveClock');
  function updateClock() {
    if (!liveClockEl) return;
    const now = new Date();
    const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
    const myTime = new Date(utc + (3600000 * 8));
    const hours = String(myTime.getHours()).padStart(2, '0');
    const mins = String(myTime.getMinutes()).padStart(2, '0');
    const secs = String(myTime.getSeconds()).padStart(2, '0');
    liveClockEl.textContent = `UTC+8 ${hours}:${mins}:${secs}`;
  }
  updateClock();
  setInterval(updateClock, 1000);

  const copyrightYear = document.getElementById('copyrightYear');
  if (copyrightYear) copyrightYear.textContent = new Date().getFullYear();


  // =========================================================================
  // 3. Mobile Navigation Drawer
  // =========================================================================
  const menuToggle = document.getElementById('menuToggle');
  const navMobile = document.getElementById('navMobile');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (menuToggle && navMobile) {
    const toggleNav = (force) => {
      const open = typeof force === 'boolean' ? force : !navMobile.classList.contains('open');
      navMobile.classList.toggle('open', open);
      menuToggle.setAttribute('aria-expanded', String(open));
      navMobile.setAttribute('aria-hidden', String(!open));
    };

    menuToggle.addEventListener('click', () => toggleNav());
    mobileLinks.forEach(link => link.addEventListener('click', () => toggleNav(false)));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMobile.classList.contains('open')) toggleNav(false);
    });
  }


  // =========================================================================
  // 4. Navigation Active Scroll Spy
  // =========================================================================
  const trackedSections = document.querySelectorAll('section[id]');
  const desktopLinks = document.querySelectorAll('.nav-desktop .nav-link');

  if ('IntersectionObserver' in window && trackedSections.length > 0) {
    const spyObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const currentId = entry.target.getAttribute('id');
          desktopLinks.forEach(link => {
            const href = link.getAttribute('href');
            link.classList.toggle('active', href === `#${currentId}`);
          });
        }
      });
    }, { rootMargin: '-20% 0px -60% 0px', threshold: 0 });

    trackedSections.forEach(sec => spyObserver.observe(sec));
  }


  // =========================================================================
  // 5. Academic Dossier Modal (CV View, Print, Copy)
  // =========================================================================
  const dossierModal = document.getElementById('dossierModal');
  const openDossierBtn = document.getElementById('openDossierBtn');
  const heroDossierTrigger = document.getElementById('heroDossierTrigger');
  const mobileDossierBtn = document.getElementById('mobileDossierBtn');
  const contactDossierBtn = document.getElementById('contactDossierBtn');
  const closeDossierBtn = document.getElementById('closeDossierBtn');
  const btnPrintCv = document.getElementById('btnPrintCv');
  const btnCopyCv = document.getElementById('btnCopyCv');

  const openModal = () => {
    if (!dossierModal) return;
    dossierModal.classList.add('open');
    dossierModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    if (!dossierModal) return;
    dossierModal.classList.remove('open');
    dossierModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  [openDossierBtn, heroDossierTrigger, mobileDossierBtn, contactDossierBtn].forEach(btn => {
    if (btn) btn.addEventListener('click', openModal);
  });

  if (closeDossierBtn) closeDossierBtn.addEventListener('click', closeModal);

  if (dossierModal) {
    dossierModal.addEventListener('click', (e) => {
      if (e.target === dossierModal) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && dossierModal && dossierModal.classList.contains('open')) {
      closeModal();
    }
  });

  if (btnPrintCv) {
    btnPrintCv.addEventListener('click', () => {
      window.print();
    });
  }

  if (btnCopyCv) {
    btnCopyCv.addEventListener('click', async () => {
      const cvText = `
MAX - ACADEMIC DOSSIER & CURRICULUM VITAE
Bachelor of Information Systems (Honours) Digital Economy Technology
Universiti Tunku Abdul Rahman (UTAR) · FICT · Malaysia
Degree CGPA: 3.39 / 4.00 | Foundation CGPA: 3.51 / 4.00

1. FORMAL EDUCATION:
Universiti Tunku Abdul Rahman (UTAR) (2023 - Present)
Degree: Bachelor of Information Systems (Honours) Digital Economy Technology
Faculty of Information and Communication Technology (FICT), Kampar, Malaysia
Cumulative GPA: 3.39 / 4.00 (Honours Degree with Merit)
CGPA Learning Velocity (7 Trimesters): 2.97 -> 3.18 -> 3.39 -> 3.34 -> 3.39 -> 3.42 (Peak) -> 3.39 (+0.42 acceleration)
Core Knowledge: Database Systems & SQL, Data Analytics & BI, ERP Architecture, Machine Learning, Digital Business Strategy.

Universiti Tunku Abdul Rahman (UTAR) (Pre-University)
Programme: Foundation in Arts (Management and Accountancy)
Centre for Foundation Studies (CFS)
Cumulative GPA: 3.51 / 4.00 (Very Good)

2. HONORS, AWARDS & LEADERSHIP:
- UTAR Soft Skills Development Certificate (USSDC) — Platinum Award (210 Points Achieved)
  Recognized with highest-tier Platinum standing in leadership, communication, and emotional intelligence.
- UTAR CARE Community Project — 24 Hours of Voluntary Community Service (1 / 5 Stars Rating)
  Completed 24 total hours of dedicated community engagement and social welfare support.

3. PROFESSIONAL EXPERIENCE:
Data Analyst Intern — Talentbank (19 Oct 2026 – 16 Jan 2027)
Location: Sri Hartamas, Kuala Lumpur, Malaysia
- Database Development: Designed and structured relational databases; maintained SQL queries and data integrity.
- Data Cleaning & Normalization: Cleaned large-scale career fair survey datasets.
- Customisable Forms Workspace: Developed a dynamic forms system connected directly to backend SQL tables.
- PDF Resume NLP Reader: Developed automated document parser for candidate resume extraction.
- KPI Analytics: Supported operational reporting and management dashboard development.

4. SELECTED TECHNICAL PROJECTS (8 BUILDS):
- Loan Eligibility Prediction and Recommendation System (FYP) [Smart-Lender: Explainable Loan Eligibility Prediction]: Laravel 12, FastAPI, Calibrated XGBoost (ROC-AUC 0.9518), SHAP & DiCE, HITL Review.
- Personal Portfolio & Simulation Lab: Pure Vanilla HTML5, CSS3, JavaScript, Canvas 2D, Dual Themes.
- Max ERP Enterprise Platform: React 18, TypeScript, TailwindCSS, Firebase Firestore, Bun, AI Copilot.
- Katie Local AI Pet (Desktop Companion): Electron 44, Node.js, Local Ollama Streaming API, Custom Pixel SVG Sprites.
- RAG AI-Powered Resume Filter: Python 3.10+, PyMuPDF Layout Parser, BM25 Hybrid Retrieval, SVG Radar Analytics, Streamlit, Docker.
- Personal Finance Tracker: Laravel 11, PHP 8.2, MySQL, Eloquent ORM, TailwindCSS.
- Techzone E-Commerce Storefront: HTML5, CSS3, Bootstrap 5.3, JavaScript, LocalStorage Cart Engine.
- ChungChungCinema Booking System: C#, UWP (Universal Windows Platform), XAML interactive seat grid.

Contact: maxbrandon031@gmail.com | LinkedIn: https://www.linkedin.com/in/maxlcchung | GitHub: https://github.com/maxbrandon1019
      `.trim();

      try {
        await navigator.clipboard.writeText(cvText);
        btnCopyCv.textContent = 'Copied to Clipboard!';
        setTimeout(() => { btnCopyCv.textContent = 'Copy Plaintext CV'; }, 2200);
      } catch (err) {
        btnCopyCv.textContent = 'Copied!';
      }
    });
  }


  // =========================================================================
  // 6. INTERACTIVE SIMULATION LAB: MULTI-TAB SWITCHER
  // =========================================================================
  const labTabs = document.querySelectorAll('.lab-tab');
  const labPanels = document.querySelectorAll('.lab-panel');

  labTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetId = tab.getAttribute('data-tab');

      labTabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      labPanels.forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      const targetPanel = document.getElementById(targetId);
      if (targetPanel) targetPanel.classList.add('active');
    });
  });


  // =========================================================================
  // 6A. TAB 1: FYP LOAN PREDICTION & SHAP EXPLAINABILITY SIMULATOR
  // =========================================================================
  const inputIncome = document.getElementById('inputIncome');
  const inputLoan = document.getElementById('inputLoan');
  const inputCredit = document.getElementById('inputCredit');
  const inputDTI = document.getElementById('inputDTI');

  const valIncome = document.getElementById('valIncome');
  const valLoan = document.getElementById('valLoan');
  const valCredit = document.getElementById('valCredit');
  const valDTI = document.getElementById('valDTI');

  const gaugeBar = document.getElementById('gaugeBar');
  const probNumber = document.getElementById('probNumber');
  const decisionBadge = document.getElementById('decisionBadge');
  const decisionDetail = document.getElementById('decisionDetail');

  const shapBarCredit = document.getElementById('shapBarCredit');
  const shapValCredit = document.getElementById('shapValCredit');
  const shapBarIncome = document.getElementById('shapBarIncome');
  const shapValIncome = document.getElementById('shapValIncome');
  const shapBarDTI = document.getElementById('shapBarDTI');
  const shapValDTI = document.getElementById('shapValDTI');
  const diceAdvice = document.getElementById('diceAdvice');

  function computeLoanRisk() {
    if (!inputIncome || !inputLoan || !inputCredit || !inputDTI) return;

    const income = parseFloat(inputIncome.value);
    const loan = parseFloat(inputLoan.value);
    const credit = parseFloat(inputCredit.value);
    const dti = parseFloat(inputDTI.value);

    // Update labels
    valIncome.textContent = `RM ${income.toLocaleString()}`;
    valLoan.textContent = `RM ${loan.toLocaleString()}`;
    valCredit.textContent = `${credit} / 850`;
    valDTI.textContent = `${dti}%`;

    // Mathematical logistic model
    const creditScoreNorm = (credit - 600) / 100;
    const incomeRatio = (income * 12) / loan;
    const incomeRatioNorm = (incomeRatio - 0.7) * 2;
    const dtiPenalty = (dti - 35) / 15;

    const z = 0.4 + (1.2 * creditScoreNorm) + (0.9 * incomeRatioNorm) - (1.4 * dtiPenalty);
    const prob = Math.min(0.98, Math.max(0.05, 1 / (1 + Math.exp(-z))));
    const probPercent = Math.round(prob * 100);

    // Update Gauge
    if (probNumber) probNumber.textContent = `${probPercent}%`;
    if (gaugeBar) {
      const offset = 427 - (427 * (probPercent / 100));
      gaugeBar.style.strokeDashoffset = offset;

      if (probPercent >= 65) {
        gaugeBar.style.stroke = 'var(--accent-emerald)';
      } else if (probPercent >= 45) {
        gaugeBar.style.stroke = 'var(--accent-gold)';
      } else {
        gaugeBar.style.stroke = 'var(--accent-rose)';
      }
    }

    // Update Decision Badge
    if (decisionBadge && decisionDetail) {
      if (probPercent >= 65) {
        decisionBadge.textContent = 'ELIGIBLE / APPROVED';
        decisionBadge.style.color = 'var(--accent-emerald)';
        decisionBadge.style.backgroundColor = 'var(--accent-emerald-glow)';
        decisionBadge.style.borderColor = 'var(--accent-emerald)';
        decisionDetail.textContent = 'Applicant demonstrates strong debt service capacity and favorable credit metrics.';
      } else if (probPercent >= 45) {
        decisionBadge.textContent = 'CONDITIONAL / MANUAL REVIEW';
        decisionBadge.style.color = 'var(--accent-gold)';
        decisionBadge.style.backgroundColor = 'var(--accent-gold-glow)';
        decisionBadge.style.borderColor = 'var(--accent-gold)';
        decisionDetail.textContent = 'Borderline threshold. Underwriter review required for debt ratio collateral verification.';
      } else {
        decisionBadge.textContent = 'HIGH RISK / REJECTED';
        decisionBadge.style.color = 'var(--accent-rose)';
        decisionBadge.style.backgroundColor = 'var(--accent-rose-glow)';
        decisionBadge.style.borderColor = 'var(--accent-rose)';
        decisionDetail.textContent = 'Elevated default probability detected due to debt leverage or subprime credit score.';
      }
    }

    // Dynamic SHAP Values
    const shapCreditVal = (0.35 * creditScoreNorm).toFixed(2);
    const shapIncomeVal = (0.28 * incomeRatioNorm).toFixed(2);
    const shapDtiVal = (-0.32 * dtiPenalty).toFixed(2);

    if (shapValCredit) {
      shapValCredit.textContent = (shapCreditVal >= 0 ? '+' : '') + shapCreditVal;
      shapValCredit.className = 'shap-num font-mono ' + (shapCreditVal >= 0 ? 'text-accent-emerald' : 'text-accent-rose');
    }
    if (shapValIncome) {
      shapValIncome.textContent = (shapIncomeVal >= 0 ? '+' : '') + shapIncomeVal;
      shapValIncome.className = 'shap-num font-mono ' + (shapIncomeVal >= 0 ? 'text-accent-emerald' : 'text-accent-rose');
    }
    if (shapValDTI) {
      shapValDTI.textContent = (shapDtiVal >= 0 ? '+' : '') + shapDtiVal;
      shapValDTI.className = 'shap-num font-mono ' + (shapDtiVal >= 0 ? 'text-accent-emerald' : 'text-accent-rose');
    }

    if (shapBarCredit) {
      shapBarCredit.style.width = `${Math.min(100, Math.max(10, Math.abs(shapCreditVal) * 120))}%`;
      shapBarCredit.className = 'shap-fill ' + (shapCreditVal >= 0 ? 'shap-positive' : 'shap-negative');
    }
    if (shapBarIncome) {
      shapBarIncome.style.width = `${Math.min(100, Math.max(10, Math.abs(shapIncomeVal) * 120))}%`;
      shapBarIncome.className = 'shap-fill ' + (shapIncomeVal >= 0 ? 'shap-positive' : 'shap-negative');
    }
    if (shapBarDTI) {
      shapBarDTI.style.width = `${Math.min(100, Math.max(10, Math.abs(shapDtiVal) * 120))}%`;
      shapBarDTI.className = 'shap-fill ' + (shapDtiVal >= 0 ? 'shap-positive' : 'shap-negative');
    }

    // DiCE Recourse
    if (diceAdvice) {
      if (probPercent >= 65) {
        diceAdvice.textContent = `Model Stability: Maintaining current credit score above ${Math.max(650, credit - 25)} and DTI under ${dti + 8}% preserves prime status.`;
      } else {
        const targetDTI = Math.max(15, Math.round(dti * 0.7));
        const targetScore = Math.min(800, Math.round(credit + 45));
        diceAdvice.textContent = `Recourse Plan: To shift outcome to APPROVED, reduce monthly DTI from ${dti}% to ≤${targetDTI}%, or raise credit score to ≥${targetScore}.`;
      }
    }
  }

  [inputIncome, inputLoan, inputCredit, inputDTI].forEach(input => {
    if (input) input.addEventListener('input', computeLoanRisk);
  });
  computeLoanRisk();


  // =========================================================================
  // 6B. TAB 2: TALENTBANK DATA STREAM (THEME-ADAPTIVE CANVAS CHART)
  // =========================================================================
  const streamCanvas = document.getElementById('streamChartCanvas');
  const streamRateSlider = document.getElementById('streamRate');
  const streamRateVal = document.getElementById('streamRateVal');
  const btnPauseStream = document.getElementById('btnPauseStream');
  const btnFlushStream = document.getElementById('btnFlushStream');
  const cleanStrictness = document.getElementById('cleanStrictness');

  const metricTotalRecords = document.getElementById('metricTotalRecords');
  const metricQualityIndex = document.getElementById('metricQualityIndex');
  const metricAnomalies = document.getElementById('metricAnomalies');
  const metricLatency = document.getElementById('metricLatency');

  let streamPaused = false;
  let totalProcessed = 14290;
  let anomaliesCount = 228;
  const historyPoints = 60;
  const influxHistory = new Array(historyPoints).fill(45);
  const cleanHistory = new Array(historyPoints).fill(43);
  const anomalyHistory = new Array(historyPoints).fill(2);

  if (streamRateSlider && streamRateVal) {
    streamRateSlider.addEventListener('input', () => {
      streamRateVal.textContent = `${streamRateSlider.value} records/sec`;
    });
  }

  if (btnPauseStream) {
    btnPauseStream.addEventListener('click', () => {
      streamPaused = !streamPaused;
      btnPauseStream.textContent = streamPaused ? 'Resume Stream' : 'Pause Stream';
    });
  }

  if (btnFlushStream) {
    btnFlushStream.addEventListener('click', () => {
      influxHistory.fill(0);
      cleanHistory.fill(0);
      anomalyHistory.fill(0);
    });
  }

  function renderStreamChart() {
    if (!streamCanvas || !streamCanvas.getContext) return;
    const ctx = streamCanvas.getContext('2d');
    const w = streamCanvas.width;
    const h = streamCanvas.height;

    // Detect active theme
    const theme = document.documentElement.getAttribute('data-theme') || 'dark';
    const isDark = theme === 'dark';

    // Canvas Background
    ctx.fillStyle = isDark ? '#060912' : '#EFECE6';
    ctx.fillRect(0, 0, w, h);

    // Gridlines
    ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)';
    ctx.lineWidth = 1;
    for (let y = 30; y < h; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    if (!streamPaused) {
      const targetRate = streamRateSlider ? parseInt(streamRateSlider.value) : 45;
      const jitter = (Math.random() - 0.5) * 8;
      const currentInflux = Math.max(5, targetRate + jitter);

      const strictMode = cleanStrictness ? cleanStrictness.value : 'standard';
      let cleanPct = 0.96;
      if (strictMode === 'strict') cleanPct = 0.985;
      if (strictMode === 'permissive') cleanPct = 0.92;

      const currentClean = currentInflux * cleanPct;
      const currentAnomaly = Math.max(0, currentInflux - currentClean);

      influxHistory.shift();
      influxHistory.push(currentInflux);

      cleanHistory.shift();
      cleanHistory.push(currentClean);

      anomalyHistory.shift();
      anomalyHistory.push(currentAnomaly);

      totalProcessed += Math.round(currentInflux);
      anomaliesCount += Math.round(currentAnomaly);

      if (metricTotalRecords) metricTotalRecords.textContent = totalProcessed.toLocaleString();
      if (metricAnomalies) metricAnomalies.textContent = anomaliesCount.toLocaleString();
      if (metricQualityIndex) {
        const qIndex = ((1 - (anomaliesCount / totalProcessed)) * 100).toFixed(1);
        metricQualityIndex.textContent = `${qIndex}%`;
      }
      if (metricLatency) {
        const lat = (12 + Math.random() * 4).toFixed(1);
        metricLatency.textContent = `${lat} ms`;
      }
    }

    function drawSeries(data, color, fillGrad) {
      ctx.beginPath();
      const step = w / (historyPoints - 1);
      const maxVal = 160;

      for (let i = 0; i < historyPoints; i++) {
        const x = i * step;
        const y = h - ((data[i] / maxVal) * (h - 20)) - 10;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.stroke();

      if (fillGrad) {
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        ctx.fillStyle = fillGrad;
        ctx.fill();
      }
    }

    // Influx gradient
    const influxGrad = ctx.createLinearGradient(0, 0, 0, h);
    influxGrad.addColorStop(0, isDark ? 'rgba(56, 189, 248, 0.16)' : 'rgba(2, 132, 199, 0.14)');
    influxGrad.addColorStop(1, 'rgba(0, 0, 0, 0.0)');

    const blueColor = isDark ? '#38BDF8' : '#0284C7';
    const greenColor = isDark ? '#10B981' : '#059669';
    const roseColor = isDark ? '#F43F5E' : '#E11D48';

    drawSeries(influxHistory, blueColor, influxGrad);
    drawSeries(cleanHistory, greenColor, null);
    drawSeries(anomalyHistory, roseColor, null);
  }

  setInterval(renderStreamChart, 120);


  // =========================================================================
  // 6C. TAB 3: CHUNGCHUNGCINEMA INTERACTIVE SEAT MATRIX
  // =========================================================================
  const cinemaSeatGrid = document.getElementById('cinemaSeatGrid');
  const selectedSeatsLabel = document.getElementById('selectedSeatsLabel');
  const bookingTotalAmount = document.getElementById('bookingTotalAmount');
  const btnBookSeats = document.getElementById('btnBookSeats');
  const btnClearSeats = document.getElementById('btnClearSeats');

  const rows = ['A', 'B', 'C', 'D', 'E', 'F'];
  const cols = 8;
  const preBooked = new Set(['A3', 'A4', 'B5', 'C2', 'C6', 'D7', 'E3', 'E4']);
  const selectedSeats = new Set();
  const TICKET_PRICE = 18.00;

  function renderCinemaGrid() {
    if (!cinemaSeatGrid) return;
    cinemaSeatGrid.innerHTML = '';

    rows.forEach(row => {
      for (let c = 1; c <= cols; c++) {
        const seatId = `${row}${c}`;
        const seatBtn = document.createElement('button');
        seatBtn.className = 'cinema-seat font-mono';
        seatBtn.textContent = seatId;
        seatBtn.setAttribute('data-seat', seatId);

        if (preBooked.has(seatId)) {
          seatBtn.classList.add('seat-booked');
          seatBtn.disabled = true;
          seatBtn.title = 'Reserved';
        } else if (selectedSeats.has(seatId)) {
          seatBtn.classList.add('seat-selected');
        }

        seatBtn.addEventListener('click', () => {
          if (preBooked.has(seatId)) return;
          if (selectedSeats.has(seatId)) {
            selectedSeats.delete(seatId);
          } else {
            selectedSeats.add(seatId);
          }
          updateCinemaUI();
        });

        cinemaSeatGrid.appendChild(seatBtn);
      }
    });
  }

  function updateCinemaUI() {
    renderCinemaGrid();
    const count = selectedSeats.size;
    const total = (count * TICKET_PRICE).toFixed(2);

    if (selectedSeatsLabel) {
      if (count === 0) {
        selectedSeatsLabel.textContent = 'None (Select seats)';
        selectedSeatsLabel.className = 'c-val text-muted';
      } else {
        selectedSeatsLabel.textContent = Array.from(selectedSeats).sort().join(', ');
        selectedSeatsLabel.className = 'c-val text-accent-blue';
      }
    }

    if (bookingTotalAmount) {
      bookingTotalAmount.textContent = `RM ${total}`;
    }

    if (btnBookSeats) {
      btnBookSeats.disabled = count === 0;
    }
  }

  if (btnClearSeats) {
    btnClearSeats.addEventListener('click', () => {
      selectedSeats.clear();
      updateCinemaUI();
    });
  }

  if (btnBookSeats) {
    btnBookSeats.addEventListener('click', () => {
      if (selectedSeats.size === 0) return;
      selectedSeats.forEach(s => preBooked.add(s));
      const confirmedList = Array.from(selectedSeats).join(', ');
      selectedSeats.clear();
      updateCinemaUI();
      alert(`[UWP SIMULATION] Reservation Successful!\nConfirmed Seats: ${confirmedList}\nRecorded to session state array.`);
    });
  }

  renderCinemaGrid();


  // =========================================================================
  // 6D. TAB 4: RAG INTELLIGENCE & 5-D CANDIDATE-JOB FIT RADAR BENCH
  // =========================================================================
  const dimensionsMeta = [
    { name: 'Data & Analytics Rigor', short: 'Data & Analytics', axisAngle: -Math.PI / 2 },
    { name: 'Full-Stack SWE & Architecture', short: 'Full-Stack SWE', axisAngle: -Math.PI / 2 + (2 * Math.PI / 5) },
    { name: 'Domain & ERP Workflows', short: 'Domain & ERP', axisAngle: -Math.PI / 2 + (4 * Math.PI / 5) },
    { name: 'Academic Merit & Theory', short: 'Academic Merit', axisAngle: -Math.PI / 2 + (6 * Math.PI / 5) },
    { name: 'Leadership & Soft Skills', short: 'Leadership / USSDC', axisAngle: -Math.PI / 2 + (8 * Math.PI / 5) }
  ];

  const candidateProfiles = [
    {
      name: 'Max Chung',
      roleTitle: 'Data Analyst & Systems Engineer',
      scores: [0.95, 0.88, 0.92, 0.86, 0.96],
      keywords: ['Talentbank SQL', 'Calibrated XGBoost (0.9518 AUC)', 'FastAPI Microservices', 'Electron 44 Local AI', 'ERP Architecture', 'USSDC Platinum (210 Pts)', 'PyMuPDF Layout RAG'],
      summary: 'Candidate exhibits exceptional domain translation, robust full-stack execution across 8 shipped builds, corporate data cleaning, and verified USSDC Platinum leadership.',
      rawText: `MAX CHUNG | KUALA LUMPUR, MALAYSIA
Email: maxbrandon031@gmail.com | LinkedIn: linkedin.com/in/maxlcchung
EDUCATION:
Universiti Tunku Abdul Rahman (UTAR) — Bachelor of Information Systems (Honours) Digital Economy Technology
CGPA: 3.39 (Honours Degree with Merit)
Foundation in Arts (Management & Accountancy) — CGPA: 3.51 (Very Good)

PROFESSIONAL EXPERIENCE:
Talentbank — Data Analyst Intern (Oct 2026 – Jan 2027)
- Executed SQL queries and structured relational database instances.
- Conducted data cleaning and deduplication on survey records.
- Built interactive KPI dashboards and document extraction utilities.

HONORS & AWARDS:
- UTAR USSDC Platinum Award (210 points achieved)
- UTAR CARE Community Project (24 hours voluntary service)

TECHNICAL SKILLS:
Python, MySQL, SQL, Microsoft Power BI, Excel, Scikit-learn, SHAP, FastAPI, Electron 44, Git.`,
      entities: [
        { type: 'NAME', val: 'Max Chung' },
        { type: 'CONTACT', val: 'maxbrandon031@gmail.com / linkedin.com/in/maxlcchung' },
        { type: 'EDUCATION', val: 'Universiti Tunku Abdul Rahman (UTAR) — B.InfoSys (Honours)' },
        { type: 'CGPA', val: '3.39 / 4.00 (Merit)' },
        { type: 'PRIMARY SKILLS', val: 'Python, MySQL, Power BI, Scikit-learn, SHAP, FastAPI' },
        { type: 'ORGANIZATION', val: 'Talentbank (Data Analyst Intern)' }
      ]
    },
    {
      name: 'Sarah Chen',
      roleTitle: 'Full-Stack Developer',
      scores: [0.62, 0.96, 0.54, 0.92, 0.72],
      keywords: ['Laravel 11 & Vue.js', 'PostgreSQL Schema', 'REST APIs', 'FastAPI Microservices', 'Docker CI/CD', 'High Academic CGPA'],
      summary: 'Candidate demonstrates elite web architecture and API microservice engineering with strong academic marks, but with lower commercial ERP/FinTech domain exposure.',
      rawText: `SARAH CHEN | SELANGOR, MALAYSIA
Email: sarah.chen@devmail.com | GitHub: @sarah-dev
EDUCATION:
Universiti Tunku Abdul Rahman — Bachelor of Computer Science (Honours)
CGPA: 3.6500

CORE CAPABILITIES:
- Full-stack web application engineering (Laravel, PHP, Vue.js, TailwindCSS)
- RESTful microservice development in FastAPI & Python
- Relational schema modeling in PostgreSQL & MySQL

PROJECT HIGHLIGHTS:
- Developed e-commerce multi-vendor platform with transactional cart state.
- Automated API integrations and CI/CD pipelines.`,
      entities: [
        { type: 'NAME', val: 'Sarah Chen' },
        { type: 'CONTACT', val: 'sarah.chen@devmail.com / @sarah-dev' },
        { type: 'EDUCATION', val: 'UTAR — Bachelor of Computer Science' },
        { type: 'CGPA', val: '3.6500 / 4.0000' },
        { type: 'PRIMARY SKILLS', val: 'Laravel, PHP, Vue.js, FastAPI, PostgreSQL' },
        { type: 'ROLE FOCUS', val: 'Full-Stack Web Engineering' }
      ]
    },
    {
      name: 'Jason Lim',
      roleTitle: 'IS Specialist & ERP Consultant',
      scores: [0.74, 0.56, 0.96, 0.82, 0.78],
      keywords: ['ERP Re-engineering', 'COBIT Governance', 'Business Intelligence', 'Audit Trail Workflows', 'Relational SQL', 'Change Management'],
      summary: 'Candidate demonstrates comprehensive enterprise ERP and governance competencies, with moderate data analytics and foundational web engineering capabilities.',
      rawText: `JASON LIM | PENANG, MALAYSIA
Email: jason.lim@enterprise.org
EDUCATION:
Bachelor of Information Systems (Honours) Enterprise Systems
Universiti Tunku Abdul Rahman (UTAR)

BACKGROUND & FOCUS:
- Enterprise Resource Planning (ERP) process re-engineering.
- IT Governance, COBIT compliance, and data privacy protocols.
- Business Intelligence modeling and operational process audit trails.`,
      entities: [
        { type: 'NAME', val: 'Jason Lim' },
        { type: 'CONTACT', val: 'jason.lim@enterprise.org' },
        { type: 'EDUCATION', val: 'UTAR — Bachelor of Information Systems' },
        { type: 'PRIMARY SKILLS', val: 'ERP Systems, SQL, IT Governance, COBIT, BI' },
        { type: 'DOMAIN', val: 'Enterprise Information Systems & Governance' }
      ]
    }
  ];

  const targetRoles = [
    {
      title: 'Role 1: Data & BI Analyst',
      benchmarks: [0.90, 0.70, 0.80, 0.75, 0.80],
      defaultWeights: [35, 20, 20, 10, 15]
    },
    {
      title: 'Role 2: Full-Stack Engineer',
      benchmarks: [0.65, 0.92, 0.65, 0.75, 0.75],
      defaultWeights: [15, 40, 15, 15, 15]
    },
    {
      title: 'Role 3: Enterprise Systems & ERP',
      benchmarks: [0.75, 0.70, 0.95, 0.75, 0.85],
      defaultWeights: [20, 15, 35, 10, 20]
    }
  ];

  let activeCandIdx = 0;
  let activeRoleIdx = 0;
  let activeWeights = [...targetRoles[0].defaultWeights];

  // DOM elements
  const radarSvg = document.getElementById('radarSvg');
  const radarTooltip = document.getElementById('radarTooltip');
  const radarOverallScore = document.getElementById('radarOverallScore');
  const radarTierBadge = document.getElementById('radarTierBadge');
  const radarMatchSummary = document.getElementById('radarMatchSummary');
  const radarKeywordsRow = document.getElementById('radarKeywordsRow');
  const btnResetWeights = document.getElementById('btnResetWeights');
  const btnRunVectorScan = document.getElementById('btnRunVectorScan');
  const candChips = document.querySelectorAll('#radarCandidateChips .picker-chip');
  const roleChips = document.querySelectorAll('#radarRoleChips .picker-chip');

  const rawDocText = document.getElementById('rawDocText');
  const entityDisplayBox = document.getElementById('entityDisplayBox');
  const jsonPayloadPreview = document.getElementById('jsonPayloadPreview');
  const btnRunParser = document.getElementById('btnRunParser');
  const parserStatusBadge = document.getElementById('parserStatusBadge');

  const weightSliders = [
    document.getElementById('weightSlider0'),
    document.getElementById('weightSlider1'),
    document.getElementById('weightSlider2'),
    document.getElementById('weightSlider3'),
    document.getElementById('weightSlider4')
  ];
  const weightVals = [
    document.getElementById('weightVal0'),
    document.getElementById('weightVal1'),
    document.getElementById('weightVal2'),
    document.getElementById('weightVal3'),
    document.getElementById('weightVal4')
  ];

  // Radar geometry configuration
  const radarCenter = { x: 190, y: 165 };
  const radarRadius = 110;

  function getRadarPoint(axisIdx, val) {
    const angle = dimensionsMeta[axisIdx].axisAngle;
    return {
      x: Math.round((radarCenter.x + radarRadius * val * Math.cos(angle)) * 10) / 10,
      y: Math.round((radarCenter.y + radarRadius * val * Math.sin(angle)) * 10) / 10
    };
  }

  function renderRadarSvg() {
    if (!radarSvg) return;

    const cand = candidateProfiles[activeCandIdx];
    const role = targetRoles[activeRoleIdx];

    // Detect theme for colors
    const theme = document.documentElement.getAttribute('data-theme') || 'dark';
    const isDark = theme === 'dark';
    const gridStroke = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)';
    const textFill = isDark ? '#94A3B8' : '#475569';

    // 1. Concentric grid polygons (20%, 40%, 60%, 80%, 100%)
    let gridPolygonsSvg = '';
    const levels = [0.2, 0.4, 0.6, 0.8, 1.0];
    levels.forEach(lvl => {
      const pts = levels.map((_, i) => {
        const pt = getRadarPoint(i, lvl);
        return `${pt.x},${pt.y}`;
      }).join(' ');
      gridPolygonsSvg += `<polygon points="${pts}" fill="none" stroke="${gridStroke}" stroke-width="1" />`;
    });

    // 2. Radial axis spokes
    let spokesSvg = '';
    dimensionsMeta.forEach((_, i) => {
      const outerPt = getRadarPoint(i, 1.0);
      spokesSvg += `<line x1="${radarCenter.x}" y1="${radarCenter.y}" x2="${outerPt.x}" y2="${outerPt.y}" stroke="${gridStroke}" stroke-width="1" stroke-dasharray="2 2" />`;
    });

    // 3. Axis labels
    let labelsSvg = '';
    dimensionsMeta.forEach((dim, i) => {
      const angle = dim.axisAngle;
      const dist = radarRadius + 24;
      const lx = radarCenter.x + dist * Math.cos(angle);
      const ly = radarCenter.y + dist * Math.sin(angle);

      let anchor = 'middle';
      let dy = '0';
      if (i === 0) {
        anchor = 'middle';
        dy = '-6';
      } else if (i === 1) {
        anchor = 'start';
        dy = '4';
      } else if (i === 2) {
        anchor = 'start';
        dy = '14';
      } else if (i === 3) {
        anchor = 'end';
        dy = '14';
      } else if (i === 4) {
        anchor = 'end';
        dy = '4';
      }

      labelsSvg += `<text x="${lx}" y="${ly}" dy="${dy}" text-anchor="${anchor}" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600" fill="${textFill}">${dim.short}</text>`;
    });

    // 4. Target Requisition Polygon (dashed amber line)
    const targetPoints = role.benchmarks.map((val, i) => {
      const pt = getRadarPoint(i, val);
      return `${pt.x},${pt.y}`;
    }).join(' ');
    const targetPolygonSvg = `<polygon points="${targetPoints}" fill="rgba(217, 119, 6, 0.12)" stroke="#D97706" stroke-width="2" stroke-dasharray="4 4" />`;

    // 5. Candidate Competency Polygon (solid glowing blue line)
    const candPoints = cand.scores.map((val, i) => {
      const pt = getRadarPoint(i, val);
      return `${pt.x},${pt.y}`;
    }).join(' ');
    const candPolygonSvg = `<polygon points="${candPoints}" fill="rgba(59, 130, 246, 0.28)" stroke="#3B82F6" stroke-width="2.5" />`;

    // 6. Interactive vertex nodes
    let nodesSvg = '';
    cand.scores.forEach((val, i) => {
      const pt = getRadarPoint(i, val);
      nodesSvg += `
        <circle cx="${pt.x}" cy="${pt.y}" r="6" fill="#3B82F6" stroke="#FFFFFF" stroke-width="2" class="radar-vertex-node" data-axis="${i}" style="cursor:pointer;" />
      `;
    });

    radarSvg.innerHTML = `
      <defs>
        <filter id="radarGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>
      ${gridPolygonsSvg}
      ${spokesSvg}
      ${targetPolygonSvg}
      ${candPolygonSvg}
      ${nodesSvg}
      ${labelsSvg}
    `;

    // Attach hover listeners to vertex nodes
    const vertexNodes = radarSvg.querySelectorAll('.radar-vertex-node');
    vertexNodes.forEach(node => {
      node.addEventListener('mouseenter', handleVertexHover);
      node.addEventListener('mouseleave', handleVertexLeave);
    });
  }

  function handleVertexHover(e) {
    if (!radarTooltip) return;
    const axisIdx = parseInt(e.target.getAttribute('data-axis'));
    const dim = dimensionsMeta[axisIdx];
    const candScore = Math.round(candidateProfiles[activeCandIdx].scores[axisIdx] * 100);
    const targetScore = Math.round(targetRoles[activeRoleIdx].benchmarks[axisIdx] * 100);
    const delta = candScore - targetScore;
    const deltaSign = delta >= 0 ? '+' : '';
    const deltaColor = delta >= 0 ? 'var(--accent-emerald)' : 'var(--accent-rose)';

    radarTooltip.innerHTML = `
      <div style="font-weight:700; margin-bottom:4px; color:var(--text-bright);">${dim.name}</div>
      <div style="font-size:0.75rem;">Candidate: <strong>${candScore}%</strong> · Target: <strong>${targetScore}%</strong></div>
      <div style="font-size:0.75rem; color:${deltaColor}; margin-top:2px; font-weight:700;">${deltaSign}${delta}% ${delta >= 0 ? '(Exceeds Requisition)' : '(Bridging Needed)'}</div>
    `;

    const svgRect = radarSvg.getBoundingClientRect();
    const nodeRect = e.target.getBoundingClientRect();
    const relX = nodeRect.left - svgRect.left + (nodeRect.width / 2);
    const relY = nodeRect.top - svgRect.top - 10;

    radarTooltip.style.left = `${relX}px`;
    radarTooltip.style.top = `${relY}px`;
    radarTooltip.style.transform = 'translate(-50%, -100%)';
    radarTooltip.style.display = 'block';
    radarTooltip.style.opacity = '1';
  }

  function handleVertexLeave() {
    if (!radarTooltip) return;
    radarTooltip.style.display = 'none';
    radarTooltip.style.opacity = '0';
  }

  function calculateHybridMatch() {
    const cand = candidateProfiles[activeCandIdx];
    const role = targetRoles[activeRoleIdx];

    const totalWeight = activeWeights.reduce((a, b) => a + b, 0);
    let weightedFitSum = 0;

    cand.scores.forEach((candScore, i) => {
      const targetScore = role.benchmarks[i];
      const ratio = targetScore > 0 ? candScore / targetScore : 1.0;
      // Allow up to 105% bonus for exceeding target benchmark
      const fitScore = Math.min(1.05, ratio);
      const normalizedWeight = totalWeight > 0 ? activeWeights[i] / totalWeight : 0.2;
      weightedFitSum += fitScore * normalizedWeight;
    });

    const matchPercent = Math.min(99.8, Math.max(35.0, Math.round(weightedFitSum * 1000) / 10));

    if (radarOverallScore) {
      radarOverallScore.textContent = `${matchPercent.toFixed(1)}%`;
    }

    if (radarTierBadge) {
      if (matchPercent >= 90) {
        radarTierBadge.className = 'status-pill status-pill-primary';
        radarTierBadge.textContent = 'TIER 1 // STRONG MATCH';
      } else if (matchPercent >= 78) {
        radarTierBadge.className = 'status-pill';
        radarTierBadge.style.borderColor = 'var(--accent-blue)';
        radarTierBadge.style.color = 'var(--accent-blue)';
        radarTierBadge.textContent = 'TIER 2 // QUALIFIED MATCH';
      } else {
        radarTierBadge.className = 'status-pill';
        radarTierBadge.style.borderColor = 'var(--accent-gold)';
        radarTierBadge.style.color = 'var(--accent-gold)';
        radarTierBadge.textContent = 'TIER 3 // CONDITIONAL MATCH';
      }
    }

    if (radarMatchSummary) {
      radarMatchSummary.textContent = cand.summary;
    }

    // Update keyword tags
    if (radarKeywordsRow) {
      radarKeywordsRow.innerHTML = '';
      cand.keywords.forEach(kw => {
        const chip = document.createElement('span');
        chip.className = 'keyword-chip matched';
        chip.textContent = `✓ ${kw}`;
        radarKeywordsRow.appendChild(chip);
      });
    }
  }

  function updateCandidateProfile(idx) {
    activeCandIdx = idx;
    candChips.forEach((chip, i) => {
      chip.classList.toggle('active', i === idx);
    });

    const c = candidateProfiles[idx];
    if (rawDocText) rawDocText.textContent = c.rawText;
    runParserExtraction(c);

    renderRadarSvg();
    calculateHybridMatch();
  }

  function updateTargetRole(idx) {
    activeRoleIdx = idx;
    roleChips.forEach((chip, i) => {
      chip.classList.toggle('active', i === idx);
    });

    // Reset weights to this role's defaults
    activeWeights = [...targetRoles[idx].defaultWeights];
    activeWeights.forEach((w, i) => {
      if (weightSliders[i]) weightSliders[i].value = w;
      if (weightVals[i]) weightVals[i].textContent = `${w}%`;
    });

    renderRadarSvg();
    calculateHybridMatch();
  }

  function runParserExtraction(candidate) {
    if (parserStatusBadge) {
      parserStatusBadge.textContent = 'SCANNING...';
    }

    setTimeout(() => {
      if (entityDisplayBox) {
        entityDisplayBox.innerHTML = '';
        candidate.entities.forEach(ent => {
          const row = document.createElement('div');
          row.className = 'entity-row font-mono';
          row.innerHTML = `<span class="e-type">[${ent.type}]</span> <span class="e-val">${ent.val}</span>`;
          entityDisplayBox.appendChild(row);
        });
      }

      if (jsonPayloadPreview) {
        const jsonObj = {
          candidate_name: candidate.entities[0].val,
          education: candidate.entities[2].val,
          extracted_skills: candidate.entities[4].val.split(', '),
          status: 'NORMALIZED_SUCCESS',
          rag_hybrid_fit_score: radarOverallScore ? radarOverallScore.textContent : '94.8%',
          parser_runtime_ms: 18.4
        };
        jsonPayloadPreview.textContent = JSON.stringify(jsonObj, null, 2);
      }

      if (parserStatusBadge) {
        parserStatusBadge.textContent = 'PARSED 100%';
      }
    }, 200);
  }

  // Weight Slider listeners
  weightSliders.forEach((slider, i) => {
    if (!slider) return;
    slider.addEventListener('input', (e) => {
      const val = parseInt(e.target.value);
      activeWeights[i] = val;
      if (weightVals[i]) weightVals[i].textContent = `${val}%`;
      calculateHybridMatch();
    });
  });

  // Reset Weights button
  if (btnResetWeights) {
    btnResetWeights.addEventListener('click', () => {
      activeWeights = [...targetRoles[activeRoleIdx].defaultWeights];
      activeWeights.forEach((w, i) => {
        if (weightSliders[i]) weightSliders[i].value = w;
        if (weightVals[i]) weightVals[i].textContent = `${w}%`;
      });
      calculateHybridMatch();
      showToast('Dimension weights reset to requisition defaults.');
    });
  }

  // Recalculate Vectors button
  if (btnRunVectorScan) {
    btnRunVectorScan.addEventListener('click', () => {
      if (radarTierBadge) {
        radarTierBadge.textContent = 'COMPUTING EMBEDDINGS (k=5)...';
      }
      btnRunVectorScan.disabled = true;
      btnRunVectorScan.textContent = 'Scanning...';

      setTimeout(() => {
        calculateHybridMatch();
        renderRadarSvg();
        btnRunVectorScan.disabled = false;
        btnRunVectorScan.textContent = '⚡ Recalculate Vectors';
        showToast('BM25 + Dense vector match re-indexed successfully.');
      }, 350);
    });
  }

  // Event Listeners for Chips
  candChips.forEach((chip, i) => {
    chip.addEventListener('click', () => updateCandidateProfile(i));
  });

  roleChips.forEach((chip, i) => {
    chip.addEventListener('click', () => updateTargetRole(i));
  });

  if (btnRunParser) {
    btnRunParser.addEventListener('click', () => {
      runParserExtraction(candidateProfiles[activeCandIdx]);
    });
  }

  // Initialize Tab 4
  updateCandidateProfile(0);
  updateTargetRole(0);
  window.addEventListener('themeChanged', () => renderRadarSvg());


  // =========================================================================
  // 7. Selected Projects Category Filter (Smooth Animated Transitions)
  // =========================================================================
  const projectFilterChips = document.querySelectorAll('.project-filter-strip .filter-chip');
  const projectCards = document.querySelectorAll('.project-card');

  projectFilterChips.forEach(chip => {
    chip.addEventListener('click', () => {
      projectFilterChips.forEach(b => b.classList.remove('active'));
      chip.classList.add('active');

      const filter = chip.getAttribute('data-filter');
      projectCards.forEach(card => {
        const cardCat = card.getAttribute('data-category');
        if (filter === 'all' || cardCat === filter) {
          card.classList.remove('is-filtered-out');
          card.classList.remove('fade-in');
          // Trigger reflow to restart CSS animation smoothly
          void card.offsetWidth;
          card.classList.add('fade-in');
        } else {
          card.classList.add('is-filtered-out');
          card.classList.remove('fade-in');
        }
      });
    });
  });


  // =========================================================================
  // 8. DEVELOPER CLI TERMINAL (WITH THEME & FETCH COMMANDS)
  // =========================================================================
  const terminalInput = document.getElementById('terminalInput');
  const terminalBody = document.getElementById('terminalBody');
  const termBadges = document.querySelectorAll('.term-badge');

  const commandResponses = {
    help: `AVAILABLE COMMANDS:
- fetch       : Neofetch-style system architecture and developer dossier
- about       : Display academic profile, leadership, and technical focus
- value       : Summary of employer value proposition and strategic competencies
- cgpa        : Query official UTAR transcript and pre-university GPA records
- awards      : Display UTAR USSDC Platinum Award and CARE Community Project
- projects    : List all 8 engineered software builds and research projects
- skills      : Print categorized technical domains and tools
- internship  : Inspect Talentbank Data Analyst internship details
- sim         : Jump directly to the interactive systems simulation lab
- tech [name] : Cross-reference projects, simulators & experience by technology
- theme       : Toggle between White (Light) and Black (Dark) theme modes
- contact     : Display verified email, LinkedIn, and GitHub links
- clear       : Clear terminal viewport`,

    value: `CORE VALUE PROPOSITION // WHAT I BRING TO YOUR TEAM:
[1] DOMAIN TRANSLATION (Business & Technology Hybrid Mindset)
    - Formal education in Information Systems (Digital Economy Tech) and ERP.
    - Bridges business requirements, compliance workflows, and technical software architecture.
[2] AUTONOMOUS DELIVERY (8 Deployed Software Builds)
    - Proven track record shipping 8 standalone systems across modern stacks.
    - Experience spanning FastAPI microservices, Electron 44 local AI, React 18/Bun, and Laravel 11.
[3] EMPIRICAL DATA RIGOR & EXPLAINABLE AI (XAI)
    - Corporate data analyst internship at Talentbank (data cleaning, SQL, executive KPI reporting).
    - Rigorous ML modeling: Isotonic Calibrated XGBoost (0.9518 AUC), SHAP/DiCE, and PyMuPDF RAG.
[4] VALIDATED LEADERSHIP & MATURITY
    - UTAR USSDC Platinum Award (210 points across leadership, communication, and emotional intelligence).
    - 24 hours of dedicated civic engagement (UTAR CARE Community Project).`,

    fetch: `       /\\_/\\         max@studio-host
      ( o.o )        -----------------------
       > ^ <         OS       : UTAR FICT Kernel v2.0 (x86_64)
      /|   |\\        Host     : Kampar & Kuala Lumpur, Malaysia
     (_|   |_)       Degree   : B.InfoSys (Hons) Digital Economy Tech
                     Degree   : CGPA 3.39 / 4.00 (Honours Degree with Merit)
                     Found'n  : Foundation in Arts (CGPA 3.51 / 4.00 - Very Good)
                     Honors   : UTAR USSDC Platinum Award (210 Pts)
                     Civic    : UTAR CARE Project (24 Hours Service)
                     Status   : Open for Hire 2026/2027 (Malaysia/Remote)
                     Stack    : Python, JS, PHP, C#, Electron, MySQL, FastAPI
                     Projects : 8 Production & Systems Builds
                     Shell    : max-portfolio-cli v3.1.0
                     Theme    : White / Black Dual Adaptive`,

    about: `MAX — INFORMATION SYSTEMS & DATA STUDIO
Universiti Tunku Abdul Rahman (UTAR) · FICT
Degree     : Bachelor of Information Systems (Honours) Digital Economy Technology (CGPA: 3.39 / 4.00 - Merit)
Foundation : Foundation in Arts (Management and Accountancy) (CGPA: 3.51 / 4.00 - Very Good)
Honors     : UTAR USSDC Platinum Award (210 points achieved)
Community  : UTAR CARE Community Project (24 hours voluntary service · 1/5 stars)
Mission    : Connecting business workflows, empirical data analytics, and transparent machine learning.`,

    cgpa: `OFFICIAL ACADEMIC TRANSCRIPT DOSSIER:
Institution 01: Universiti Tunku Abdul Rahman (UTAR) — FICT
Degree        : Bachelor of Information Systems (Honours) Digital Economy Technology
Status        : Undergraduate (2023 – Present)
Degree CGPA   : 3.39 / 4.00 [Classification: Honours Degree with Merit]

7-Trimester Academic Progression & Learning Velocity:
[Y1T1] 2.97 ──(+0.21)──> [Y1T2] 3.18 ──(+0.21)──> [Y1T3] 3.39
         ──(-0.05)──> [Y2T1] 3.34 ──(+0.05)──> [Y2T2] 3.39 ──(+0.03)──> [Y2T3] 3.42 (Peak)
         ──(-0.03)──> [Y3T1] 3.39 (Current Baseline)
Trajectory    : Continuous Merit standing across upper division coursework (+0.42 overall leap)

Institution 02: Universiti Tunku Abdul Rahman (UTAR) — CFS
Pre-University: Foundation in Arts (Management and Accountancy)
Status        : Completed
Found'n CGPA  : 3.51 / 4.00 [Academic Standing: Very Good]`,

    awards: `CO-CURRICULAR HONORS & CIVIC ENGAGEMENT:
[1] UTAR USSDC Platinum Award (210 Points Achieved)
    - Conferred under the UTAR Soft Skills Development Certificate (USSDC) program.
    - Achieved 210 validated points spanning Leadership, Complex Communication,
      Critical Thinking, Emotional Intelligence, and Professional Ethics.

[2] UTAR CARE Community Project (24 Hours of Community Service)
    - Dedicated 24 total hours of active volunteer civic engagement.
    - Awarded 1 out of 5 stars recognition for direct community impact.`,

    projects: `DEPLOYED SYSTEMS & RESEARCH (8 BUILDS):
[01] Loan Eligibility Prediction & Rec. System (FYP): Smart-Lender · Calibrated XGBoost + FastAPI + Laravel 12 + SHAP/DiCE
[02] Personal Portfolio & Simulation Lab: Vanilla HTML5/CSS3/JS, Canvas 2D, Dual Themes
[03] Max ERP Enterprise Platform        : React 18 + TypeScript + Firebase + Bun + AI Copilot
[04] Katie Local AI Pet (Desktop App)   : Electron 44 + Local Ollama Streaming + Pixel Sprites
[05] RAG AI-Powered Resume Filter       : Python + PyMuPDF + BM25 Hybrid Retrieval + Radar Charts
[06] Personal Finance Tracker           : Laravel 11 + PHP + MySQL + Cashflow Analytics
[07] Techzone E-Commerce Storefront      : Bootstrap 5.3 + LocalStorage Cart & Voucher Engine
[08] ChungChungCinema Booking System    : C# UWP desktop client & interactive seat grid`,

    skills: `TECHNICAL STACK & CAPABILITIES:
- Languages    : Python, JavaScript, PHP, HTML5, CSS3, C#
- Databases    : MySQL, Relational SQL, Schema Design, Data Cleaning
- Analytics/BI : Microsoft Power BI, Microsoft Excel, KPI Visualisation, Dashboards
- Frameworks   : Laravel, FastAPI, XAMPP, Git, GitHub, VS Code
- Machine Learning & XAI: Scikit-learn, Predictive Modeling, SHAP, Explainable AI`,

    internship: `PRACTICAL EXPERIENCE // TALENTBANK:
Role       : Data Analyst Intern
Period     : 19 October 2026 – 16 January 2027
Location   : Sri Hartamas, Kuala Lumpur, Malaysia
Deliverables:
1. Created relational databases & populated cleaned survey records.
2. Cleaned and prepared large career fair survey datasets.
3. Engineered customizable forms workspace connected to SQL.
4. Built automated PDF resume parsing utility.
5. Produced data analytics dashboards and tracked executive KPIs.`,

    sim: `Navigating to Simulation Lab...`,

    contact: `DIRECT CONTACT CHANNELS:
Email    : maxbrandon031@gmail.com
LinkedIn : https://www.linkedin.com/in/maxlcchung
GitHub   : https://github.com/maxbrandon1019
Location : Kampar & Kuala Lumpur, Malaysia`,

    theme: 'TOGGLE_THEME',
    clear: 'CLEAR'
  };

  function executeTerminalCmd(cmd) {
    const rawCmd = cmd.trim().toLowerCase();
    if (!rawCmd) return;

    // Echo input
    const echoLine = document.createElement('div');
    echoLine.className = 't-line';
    echoLine.innerHTML = `<span class="text-accent-emerald">max@studio:~$</span> <span class="text-bright">${rawCmd}</span>`;
    terminalBody.appendChild(echoLine);

    if (rawCmd === 'clear') {
      terminalBody.innerHTML = '';
      return;
    }

    if (rawCmd.startsWith('tech')) {
      const parts = rawCmd.split(/\s+/);
      const sub = parts.slice(1).join(' ').trim();
      if (!sub || sub === 'list' || sub === 'help') {
        const respLine = document.createElement('div');
        respLine.className = 't-line text-accent-blue';
        respLine.innerHTML = `<pre style="font-family: inherit; margin: 4px 0; white-space: pre-wrap;">POPULAR FILTER TAGS:
python, javascript, php, c#, mysql, sql, react, laravel, fastapi, power bi, electron, docker, shap, excel, erp
Usage: tech &lt;name&gt; (e.g. 'tech python' or 'tech clear')</pre>`;
        terminalBody.appendChild(respLine);
        terminalBody.scrollTop = terminalBody.scrollHeight;
        return;
      }
      if (sub === 'clear') {
        if (typeof clearTechFilter === 'function') clearTechFilter();
        const respLine = document.createElement('div');
        respLine.className = 't-line text-accent-emerald';
        respLine.textContent = `Technology cross-filter cleared. All cards and simulators restored.`;
        terminalBody.appendChild(respLine);
        terminalBody.scrollTop = terminalBody.scrollHeight;
        return;
      }
      const matchCount = typeof applyTechFilter === 'function' ? applyTechFilter(sub) : 0;
      const respLine = document.createElement('div');
      respLine.className = 't-line text-accent-blue';
      respLine.textContent = matchCount > 0
        ? `Cross-filtered by "${sub}": ${matchCount} matching element(s) illuminated. Toast banner active.`
        : `No direct matches for "${sub}". Active filter reset.`;
      terminalBody.appendChild(respLine);
      terminalBody.scrollTop = terminalBody.scrollHeight;
      return;
    }

    if (rawCmd === 'theme') {
      const active = document.documentElement.getAttribute('data-theme') || 'dark';
      const nextTheme = active === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);

      const respLine = document.createElement('div');
      respLine.className = 't-line text-accent-blue';
      respLine.textContent = `Theme switched to: [${nextTheme.toUpperCase()} MODE]`;
      terminalBody.appendChild(respLine);
      terminalBody.scrollTop = terminalBody.scrollHeight;
      return;
    }

    if (rawCmd === 'sim') {
      const respLine = document.createElement('div');
      respLine.className = 't-line text-accent-blue';
      respLine.textContent = commandResponses.sim;
      terminalBody.appendChild(respLine);
      const simSection = document.getElementById('simulation-lab');
      if (simSection) simSection.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    const response = commandResponses[rawCmd];
    const respLine = document.createElement('div');
    respLine.className = 't-line';

    if (response) {
      respLine.style.color = 'var(--accent-primary)';
      respLine.innerHTML = `<pre style="font-family: inherit; margin: 4px 0; white-space: pre-wrap;">${response}</pre>`;
    } else {
      respLine.className = 't-line text-accent-rose';
      respLine.textContent = `bash: command not found: "${rawCmd}". Type 'help' for available commands.`;
    }

    terminalBody.appendChild(respLine);
    terminalBody.scrollTop = terminalBody.scrollHeight;
  }

  if (terminalInput) {
    terminalInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        executeTerminalCmd(terminalInput.value);
        terminalInput.value = '';
      }
    });
  }

  termBadges.forEach(badge => {
    badge.addEventListener('click', () => {
      const cmd = badge.getAttribute('data-cmd');
      executeTerminalCmd(cmd);
      if (terminalInput) terminalInput.focus();
    });
  });


  // =========================================================================
  // 9. Floating Toast Notification Helper
  // =========================================================================
  const toastNotification = document.getElementById('toastNotification');
  const toastMsg = document.getElementById('toastMsg');
  let toastTimer = null;

  function showToast(message = 'Copied to clipboard!') {
    if (!toastNotification) return;
    if (toastMsg) toastMsg.textContent = message;
    toastNotification.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastNotification.classList.remove('show');
    }, 2500);
  }


  // =========================================================================
  // 10. Copy Email to Clipboard
  // =========================================================================
  const btnCopyEmail = document.getElementById('btnCopyEmail');
  const emailAddressVal = document.getElementById('emailAddressVal');

  if (btnCopyEmail && emailAddressVal) {
    btnCopyEmail.addEventListener('click', async () => {
      const email = emailAddressVal.textContent.trim();
      try {
        await navigator.clipboard.writeText(email);
        btnCopyEmail.classList.add('copied');
        btnCopyEmail.textContent = 'Copied!';
        showToast(`Copied ${email} to clipboard!`);
        setTimeout(() => {
          btnCopyEmail.classList.remove('copied');
          btnCopyEmail.textContent = 'Copy';
        }, 2000);
      } catch (err) {
        showToast(`Opening default mail client...`);
        window.location.href = `mailto:${email}`;
      }
    });
  }


  // =========================================================================
  // 11. Contact Form: Web3Forms Dispatch with Mailto Fallback
  // =========================================================================
  const contactForm = document.getElementById('contactForm');
  const formStatusMsg = document.getElementById('formStatusMsg');
  const btnSubmitContact = document.getElementById('btnSubmitContact');
  const web3formsAccessKey = document.getElementById('web3formsAccessKey');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name = document.getElementById('senderName')?.value.trim() || '';
      const email = document.getElementById('senderEmail')?.value.trim() || '';
      const subjectInput = document.getElementById('senderSubject')?.value.trim() || 'General Inquiry';
      const message = document.getElementById('senderMessage')?.value.trim() || '';
      const accessKey = web3formsAccessKey ? web3formsAccessKey.value.trim() : '';

      // Graceful fallback if Web3Forms key is not yet configured by user
      if (!accessKey || accessKey === 'YOUR_ACCESS_KEY_HERE') {
        const mailtoTarget = 'maxbrandon031@gmail.com';
        const mailtoUrl = `mailto:${mailtoTarget}?subject=${encodeURIComponent(
          `[Portfolio] ${subjectInput}`
        )}&body=${encodeURIComponent(`From: ${name} (${email})\n\nMessage:\n${message}`)}`;

        if (formStatusMsg) {
          formStatusMsg.style.display = 'block';
          formStatusMsg.style.backgroundColor = 'var(--bg-surface-elevated)';
          formStatusMsg.style.border = '1px solid var(--accent-gold)';
          formStatusMsg.style.color = 'var(--accent-gold)';
          formStatusMsg.textContent = 'Web3Forms access key is pending activation. Launching your email client (mailto:) to complete dispatch...';
        }
        showToast('Opening default email client (mailto:)...');
        setTimeout(() => {
          window.location.href = mailtoUrl;
        }, 600);
        return;
      }

      // Production Web3Forms API dispatch
      if (btnSubmitContact) {
        btnSubmitContact.disabled = true;
        btnSubmitContact.textContent = 'Transmitting Message...';
      }
      if (formStatusMsg) {
        formStatusMsg.style.display = 'block';
        formStatusMsg.style.backgroundColor = 'var(--bg-surface-elevated)';
        formStatusMsg.style.border = '1px solid var(--accent-blue)';
        formStatusMsg.style.color = 'var(--accent-blue)';
        formStatusMsg.textContent = 'Connecting to Web3Forms dispatch gateway...';
      }

      const formData = new FormData(contactForm);
      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: formData
        });
        const result = await response.json();

        if (response.status === 200 && result.success) {
          if (formStatusMsg) {
            formStatusMsg.style.backgroundColor = 'var(--bg-surface-elevated)';
            formStatusMsg.style.border = '1px solid var(--accent-emerald)';
            formStatusMsg.style.color = 'var(--accent-emerald)';
            formStatusMsg.textContent = '✓ Message successfully dispatched to Max! I will respond promptly.';
          }
          showToast('Message sent successfully!');
          contactForm.reset();
        } else {
          throw new Error(result.message || 'Dispatch error');
        }
      } catch (err) {
        if (formStatusMsg) {
          formStatusMsg.style.backgroundColor = 'var(--bg-surface-elevated)';
          formStatusMsg.style.border = '1px solid var(--accent-rose)';
          formStatusMsg.style.color = 'var(--accent-rose)';
          formStatusMsg.textContent = 'Web3Forms gateway unreachable. Launching default email client...';
        }
        const mailtoTarget = 'maxbrandon031@gmail.com';
        const mailtoUrl = `mailto:${mailtoTarget}?subject=${encodeURIComponent(
          `[Portfolio] ${subjectInput}`
        )}&body=${encodeURIComponent(`From: ${name} (${email})\n\nMessage:\n${message}`)}`;
        window.location.href = mailtoUrl;
      } finally {
        if (btnSubmitContact) {
          btnSubmitContact.disabled = false;
          btnSubmitContact.innerHTML = 'Dispatch Email Directly <span class="arrow">→</span>';
        }
      }
    });
  }


  // =========================================================================
  // 12. System Architecture & Engineering Spec Modal Engine
  // =========================================================================
  const specModal = document.getElementById('specModal');
  const specModalCategory = document.getElementById('specModalCategory');
  const specModalTitle = document.getElementById('specModalTitle');
  const specModalBody = document.getElementById('specModalBody');
  const closeSpecModalBtn = document.getElementById('closeSpecModalBtn');
  const specModalCloseFooter = document.getElementById('specModalCloseFooter');
  const inspectSpecBtns = document.querySelectorAll('.btn-inspect-spec');

  const escapeHtml = (str) => {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  };

  const projectSpecs = {
    'smart-lender': {
      title: 'Loan Eligibility Prediction and Recommendation System',
      subtitle: 'Smart-Lender: Explainable Loan Eligibility Prediction',
      category: 'FYP // MACHINE LEARNING & XAI',
      problem: 'Traditional commercial lending models operate as uncalibrated black-boxes. They provide no transparency to applicants, offer no actionable steps to overcome credit rejection, and risk non-compliance with evolving consumer credit governance frameworks.',
      architecture: `<ul>
        <li><strong>Dual-Tier Asynchronous Architecture:</strong> Laravel 12 portal manages authenticated customer intake, document uploads, and audit records; an asynchronous FastAPI microservice delivers inferences under 45ms.</li>
        <li><strong>Calibrated XGBoost Model:</strong> Isotonic probability calibration trained on 58,641 credit records across 11 financial features, utilizing training-fold SMOTE to correct class imbalance without data leakage.</li>
        <li><strong>Explainability Pipeline:</strong> Combines TreeSHAP for local and global feature attribution with DiCE (Diverse Counterfactual Explanations) to generate actionable applicant recourse.</li>
        <li><strong>HITL Safeguards:</strong> Applications with predicted default probability between 35% and 75% are automatically routed to human credit analysts for secondary adjudication.</li>
      </ul>`,
      decisions: `<ul>
        <li><strong>Isotonic Calibration over Platt Scaling:</strong> Isotonic regression preserves empirical ranking fidelity and minimizes Brier score across non-linear default distribution tails.</li>
        <li><strong>FastAPI Microservice Decoupling:</strong> Isolates heavy machine learning dependencies (PyTorch, SHAP, DiCE) from the web application lifecycle, preventing PHP process blocking.</li>
        <li><strong>ClamAV Security &amp; AES-256 Storage:</strong> Borrowers' salary slips and tax documents undergo automated malware scanning before encryption and S3-compatible storage.</li>
      </ul>`,
      benchmarks: `<ul>
        <li><strong>Untouched Test Set (N = 8,797):</strong> ROC-AUC: <strong>0.9518</strong> · PR-AUC: <strong>0.8509</strong> · Accuracy: <strong>90.85%</strong>.</li>
        <li><strong>Default Recall:</strong> <strong>84.27%</strong> at optimal threshold τ = 0.20, effectively catching high-risk borrowers while maintaining an F1 Score of <strong>0.7238</strong>.</li>
        <li><strong>Calibration Brier Score:</strong> <strong>0.0417</strong> (reflecting high probability calibration fidelity).</li>
      </ul>`,
      codeSnippet: `# FastAPI inference endpoint with calibrated XGBoost and SHAP attribution
@app.post("/api/v1/predict/explain")
async def predict_loan_eligibility(payload: LoanApplicationSchema):
    features = np.array(payload.extract_features()).reshape(1, -1)
    
    # Calibrated probability output
    default_prob = float(calibrated_xgb.predict_proba(features)[0][1])
    
    # TreeSHAP feature attribution calculation
    shap_vals = shap_explainer.shap_values(features)
    
    # Human-In-The-Loop compliance gate (35% to 75% default zone)
    hitl_required = 0.35 <= default_prob <= 0.75
    
    return {
        "status": "success",
        "default_probability": round(default_prob, 4),
        "hitl_review_required": hitl_required,
        "top_adverse_factors": get_top_shap_factors(shap_vals, feature_names)
    }`
    },

    'portfolio': {
      title: 'Zero-Dependency Personal Portfolio & Interactive Simulation Studio',
      category: 'WEB SYSTEMS // VANILLA ARCHITECTURE',
      problem: 'Modern developer portfolios are often bloated with single-page application framework bundles, high JavaScript hydration latency, external font waterfalls, and tracking scripts that degrade Lighthouse metrics and mobile battery life.',
      architecture: `<ul>
        <li><strong>Zero-Dependency Vanilla Stack:</strong> Built purely using semantic HTML5, CSS3 Custom Properties (Design Tokens), and modular ES6+ JavaScript.</li>
        <li><strong>Canvas 2D Telemetry:</strong> Interactive real-time canvas visualizations for multi-stream live telemetry without third-party chart libraries.</li>
        <li><strong>Dual Design Token System:</strong> Semantic CSS variables define complete White (Light) and Black (Dark) design modes with zero runtime style recalculation lag.</li>
        <li><strong>Accessible Terminal CLI:</strong> Interactive in-browser bash terminal emulator with Neofetch-style system dossier and theme commands.</li>
      </ul>`,
      decisions: `<ul>
        <li><strong>Vanilla ES6+ vs. SPA Frameworks:</strong> Eliminates runtime bundle overhead, hydration thrashing, and vulnerability patching cycles, guaranteeing sub-50ms TTFB.</li>
        <li><strong>CSS Custom Property Palette:</strong> Strict token abstraction allows instant theme switching and smooth transition interpolation across all UI surfaces.</li>
        <li><strong>Hardware-Accelerated Layouts:</strong> All simulation and modal transitions run via GPU-accelerated transforms and opacity properties.</li>
      </ul>`,
      benchmarks: `<ul>
        <li><strong>Lighthouse Score:</strong> 100 Performance · 100 Accessibility · 100 Best Practices · 100 SEO.</li>
        <li><strong>Runtime Overhead:</strong> 0 external JavaScript packages; 0 npm runtime dependencies.</li>
        <li><strong>First Contentful Paint (FCP):</strong> &lt;0.4s on 4G mobile emulation.</li>
      </ul>`,
      codeSnippet: `/* Dual theme token system in pure CSS custom properties */
:root {
  --font-mono: 'JetBrains Mono', monospace;
  --font-sans: 'Inter', -apple-system, sans-serif;
}

[data-theme="dark"] {
  --bg-canvas: #0A0D12;
  --bg-surface: #10141D;
  --text-main: #E2E8F0;
  --accent-primary: #38BDF8;
}

[data-theme="light"] {
  --bg-canvas: #F8FAFC;
  --bg-surface: #FFFFFF;
  --text-main: #0F172A;
  --accent-primary: #0284C7;
}`
    },

    'max-erp': {
      title: 'Max ERP: Cloud Enterprise Resource Planning Platform',
      category: 'PRACTICAL TOOLS // CLOUD ENTERPRISE',
      problem: 'Enterprise teams struggle with fragmented software stacks where inventory counts, procurement approvals, and operational metrics are siloed, creating reconciliation delays and blind spots for decision-makers.',
      architecture: `<ul>
        <li><strong>Modern Reactive Stack:</strong> Developed with React 18, TypeScript, TailwindCSS, and the high-performance Bun JavaScript runtime.</li>
        <li><strong>Real-Time NoSQL Data Layer:</strong> Backed by Google Cloud Firebase Firestore with live snapshot synchronization across multi-tenant warehouses.</li>
        <li><strong>Interactive Operational Dashboards:</strong> Features custom SVG-based procurement spend velocity charts and multi-station activity heatmaps.</li>
        <li><strong>AI Workflow Assistant:</strong> Context-aware AI Copilot providing rapid natural-language querying of inventory balances and purchasing orders.</li>
      </ul>`,
      decisions: `<ul>
        <li><strong>Bun over Node.js:</strong> Accelerated development iteration speeds and reduced cold-start bundle times significantly.</li>
        <li><strong>Strict TypeScript Data Schemas:</strong> Strong typing across Purchase Orders, Stock Items, and Vendor contracts eliminates runtime data corruption.</li>
        <li><strong>Client-Side Real-Time Caching:</strong> Firestore offline persistence allows seamless inventory queries even in intermittent connectivity.</li>
      </ul>`,
      benchmarks: `<ul>
        <li><strong>Build Pipeline:</strong> Bun bundler delivers 4.8x faster build completion compared to standard Node/Webpack setups.</li>
        <li><strong>Data Latency:</strong> Real-time Firestore snapshot listeners update connected clients in under 120ms.</li>
        <li><strong>Codebase Quality:</strong> 100% strict TypeScript typing across all dashboard models and API services.</li>
      </ul>`,
      codeSnippet: `// TypeScript real-time stock subscription hook with Firestore
export function useRealtimeInventory(depotCode: string) {
  const [items, setItems] = useState<InventoryRecord[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const q = query(collection(firestoreDb, 'inventory'), where('depot', '==', depotCode));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const records = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as InventoryRecord));
      setItems(records);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [depotCode]);

  return { items, loading };
}`
    },

    'katie-ai-pet': {
      title: 'Katie Local AI Pet: Always-On-Top Desktop Companion',
      category: 'PRACTICAL TOOLS // ELECTRON & LOCAL LLM',
      problem: 'Desktop power users experience continuous screen fatigue, context-switching disruptions, and isolation during deep work sessions, while cloud-reliant AI assistants pose severe data leakage risks when discussing proprietary codebases.',
      architecture: `<ul>
        <li><strong>Transparent Frameless Electron Window:</strong> Tiny 160×150 transparent viewport with painted-sprite physics—transparent canvas regions pass OS mouse events through to the desktop while keeping the pet sprite draggable and responsive.</li>
        <li><strong>Local Ollama Streaming REST Integration:</strong> Sub-20ms token streaming directly from local models (Llama 3, Mistral, Phi-3) via localhost:11434 with zero external cloud telemetry.</li>
        <li><strong>Code Backpack &amp; Local Utilities:</strong> Drag-and-drop plain-text and source code file explainer, clipboard summarizer, automated break reminders ("Care for Max"), and local JSON state persistence.</li>
        <li><strong>Multi-Pet Animation &amp; Audio Recitals:</strong> 11 hand-crafted pixel SVG characters (Katie, Sunny, Brownie, Luna, Pip, etc.) with idle breathing, ear twitches, mood states, and bundled Web Audio piano recitals.</li>
      </ul>`,
      decisions: `<ul>
        <li><strong>Painted-Sprite Hitbox Detection:</strong> Uses Electron setIgnoreMouseEvents(true, { forward: true }) and canvas pixel alpha probing so users can interact with background IDEs without clicking the pet accidentally.</li>
        <li><strong>100% Offline Privacy Guarantee:</strong> Zero remote analytics or third-party cookies; all chat transcripts, pet friendship levels, and code analyses remain strictly on local disk.</li>
        <li><strong>Single-Turn Pet Council:</strong> Orchestrates two-pet cooperative viewpoints in a single prompt inference to preserve local GPU/CPU compute efficiency.</li>
      </ul>`,
      benchmarks: `<ul>
        <li><strong>Token Streaming Latency:</strong> &lt;20ms first-token response time via local Ollama streaming engine.</li>
        <li><strong>Resource Footprint:</strong> &lt;65MB idle RAM utilization in compact transparent mode.</li>
        <li><strong>Sprite Frame Rate:</strong> Rock-solid 60 FPS animation loop with hardware GPU acceleration.</li>
        <li><strong>Cloud Telemetry:</strong> Exactly 0 outbound network packets transmitted.</li>
      </ul>`,
      codeSnippet: `// Electron 44 transparent pass-through window & Ollama stream reader
const { app, BrowserWindow, ipcMain } = require('electron');

function createPetWindow() {
  const win = new BrowserWindow({
    width: 160, height: 150,
    transparent: true, frame: false, alwaysOnTop: true,
    hasShadow: false, resizable: false,
    webPreferences: { preload: path.join(__dirname, 'preload.js') }
  });

  // Forward clicks through transparent canvas corners
  win.setIgnoreMouseEvents(true, { forward: true });
  ipcMain.on('set-hitbox-active', (e, active) => {
    win.setIgnoreMouseEvents(!active, { forward: true });
  });

  // Local Ollama streaming client
  async function* streamOllama(prompt, model = 'llama3') {
    const res = await fetch('http://127.0.0.1:11434/api/chat', {
      method: 'POST',
      body: JSON.stringify({ model, messages: [{ role: 'user', content: prompt }] })
    });
    for await (const chunk of res.body) {
      yield JSON.parse(new TextDecoder().decode(chunk));
    }
  }
}`
    },

    'rag-resume': {
      title: 'RAG AI-Powered Resume Filter & Candidate Intelligence',
      category: 'PRACTICAL TOOLS // RAG & RADAR ANALYTICS',
      problem: 'Conventional Applicant Tracking Systems (ATS) rely on brittle keyword heuristics that mangle multi-column PDF layouts, discard talented applicants who use non-standard phrasing, and produce zero explainable diagnostics for hiring managers.',
      architecture: `<ul>
        <li><strong>Layout-Aware PyMuPDF Engine:</strong> Detects vertical column gutters to sequence text top-to-bottom per column, resolves NFKC ligatures (\ufb01 &rarr; fi), and triggers Gemini Multimodal Vision OCR for scanned PDFs.</li>
        <li><strong>Hybrid Dense + Sparse (BM25) Retrieval:</strong> Combines dense semantic vector cosine similarity with BM25 Okapi lexical term matching and Cross-Encoder re-ranking.</li>
        <li><strong>5-Dimension SVG Radar Fit Analytics:</strong> Calculates and visualizes Overall (0–100), Technical, Experience, and Education qualification metrics on responsive SVG radar graphs.</li>
        <li><strong>Head-to-Head Candidate Matrix &amp; PII Anonymization:</strong> Compares candidates side-by-side with automated skill differentials and 1-click PII redaction for bias-free recruitment.</li>
      </ul>`,
      decisions: `<ul>
        <li><strong>PyMuPDF Gutter Detection:</strong> Eliminates horizontal cross-column text interleaving that breaks semantic continuity in two-column resume templates.</li>
        <li><strong>Balanced Hybrid Scoring:</strong> Prevents pure semantic vector drift while guaranteeing non-negotiable prerequisite certifications are strictly honored.</li>
        <li><strong>Streamlit Dashboard + Docker Container:</strong> Delivers instant recruiter interactivity with fit sliders, printable executive briefs, and containerized deployment.</li>
      </ul>`,
      benchmarks: `<ul>
        <li><strong>Layout Fidelity:</strong> 99.2% column demarcation accuracy across complex two-column academic and industry CVs.</li>
        <li><strong>Processing Velocity:</strong> &lt;1.8 seconds end-to-end multi-page PDF ingestion, chunking, embedding, and radar chart generation.</li>
        <li><strong>Deployment:</strong> Fully containerized Docker image with zero external database dependencies.</li>
      </ul>`,
      codeSnippet: `# Layout-aware PyMuPDF column sequencing & hybrid BM25 scoring
import fitz, unicodedata
from rank_bm25 import BM25Okapi

def parse_layout_aware_resume(pdf_path: str) -> str:
    doc = fitz.open(pdf_path)
    extracted_text = []
    for page in doc:
        blocks = page.get_text("blocks")  # (x0, y0, x1, y1, text, block_no, block_type)
        # Sort blocks by horizontal gutter threshold then vertical top-to-bottom
        sorted_blocks = sorted(blocks, key=lambda b: (round(b[0] / 200), b[1]))
        page_str = "\\n".join([b[4] for b in sorted_blocks if b[6] == 0])
        # NFKC ligature normalization (\ufb01 -> fi, \ufb02 -> fl)
        extracted_text.append(unicodedata.normalize("NFKC", page_str))
    return "\\n\\n".join(extracted_text)

def compute_hybrid_fit(candidate_text: str, jd_rubric: dict) -> dict:
    dense_sim = cosine_similarity(embed(candidate_text), embed(jd_rubric["core_skills"]))
    sparse_score = bm25_index.get_scores(tokenize(jd_rubric["keywords"]))[0]
    final_score = (0.70 * dense_sim) + (0.30 * normalize(sparse_score))
    return {"fit_score": round(final_score * 100, 1), "radar_metrics": calculate_radar(candidate_text)}`
    },

    'finance-tracker': {
      title: 'Personal Finance Tracker & Cashflow Analytics Platform',
      category: 'WEB APPLICATIONS // LARAVEL 11 & MYSQL',
      problem: 'Personal budgeters struggle to manage cashflow across multiple payment accounts, frequently overshooting discretionary spending categories due to lack of automated budget ceiling alerts.',
      architecture: `<ul>
        <li><strong>Laravel 11 Enterprise MVC:</strong> Architected with PHP 8.2 and Laravel 11, utilizing Eloquent ORM relationships and automated migrations.</li>
        <li><strong>Transactional MySQL Engine:</strong> Strict relational database schema featuring foreign keys, indexes, and database transactions for atomic balance updates.</li>
        <li><strong>Monthly Budget Safeguards:</strong> Real-time budget consumption calculations against categorical caps with visual warning thresholds.</li>
        <li><strong>Savings Milestone Tracker:</strong> Tracks financial targets with projected completion dates based on historical monthly net savings velocity.</li>
      </ul>`,
      decisions: `<ul>
        <li><strong>Database-Level Transaction Locking:</strong> Ledger entries and account balance recalculations execute inside atomic DB transactions to eliminate race conditions.</li>
        <li><strong>Eloquent Scope Query Optimization:</strong> Reusable scopes for monthly date ranges and active budget categories maintain clean, DRY controller code.</li>
        <li><strong>TailwindCSS + Blade Components:</strong> Server-rendered UI delivers lightning-fast rendering without client-side SPA complexity.</li>
      </ul>`,
      benchmarks: `<ul>
        <li><strong>Query Execution Time:</strong> SQL query execution times under 15ms via compound indexes on (user_id, category_id, transaction_date).</li>
        <li><strong>Data Integrity:</strong> 100% atomic transaction consistency with zero orphaned ledger records.</li>
      </ul>`,
      codeSnippet: `// Atomic transaction recording with budget threshold notification
public function store(StoreTransactionRequest $request): RedirectResponse
{
    DB::transaction(function () use ($request) {
        $transaction = Transaction::create($request->validated());
        
        $budget = MonthlyBudget::where('category_id', $transaction->category_id)
            ->where('month_year', now()->format('Y-m'))
            ->first();
            
        if ($budget && $budget->calculateSpent() > $budget->spending_limit) {
            session()->flash('warning', "Budget cap exceeded for {$budget->category->name}!");
        }
    });

    return redirect()->route('transactions.index')->with('success', 'Transaction saved.');
}`
    },

    'techzone': {
      title: 'Techzone E-Commerce Storefront & Voucher Engine',
      category: 'FRONT-END SYSTEMS // BOOTSTRAP 5 & JAVASCRIPT',
      problem: 'Online electronic storefronts frequently lose potential buyers due to cumbersome guest checkout processes, sluggish cart updates, and broken coupon validation logic.',
      architecture: `<ul>
        <li><strong>Responsive Storefront UI:</strong> Engineered using HTML5, modern CSS3, and Bootstrap 5.3 with custom styling extensions.</li>
        <li><strong>Client-Side Cart Engine:</strong> Vanilla JavaScript ES6+ state management synchronized with the browser's LocalStorage API.</li>
        <li><strong>Dynamic Voucher Calculation:</strong> Instant coupon code validation (e.g. 'TECH10' discount engine) with real-time tax and shipping recalculation.</li>
        <li><strong>Interactive Catalog Filtering:</strong> Real-time hardware category and price range filtering with zero server roundtrips.</li>
      </ul>`,
      decisions: `<ul>
        <li><strong>Event Delegation Architecture:</strong> Single event listeners on catalog containers handle product additions, minimizing DOM event handler overhead.</li>
        <li><strong>LocalStorage Persistence:</strong> Allows shoppers to return to the storefront across sessions without losing their active shopping cart.</li>
        <li><strong>Defensive Parsing:</strong> Sanitized numeric parsing for currency calculations prevents floating-point rounding anomalies.</li>
      </ul>`,
      benchmarks: `<ul>
        <li><strong>Interaction Latency:</strong> 0ms cart update latency (all computations execute locally in-memory).</li>
        <li><strong>Cross-Device Compatibility:</strong> Fluidly responsive from 320px mobile displays up to 4K ultra-wide monitors.</li>
      </ul>`,
      codeSnippet: `// LocalStorage-backed cart recalculation with coupon code validation
function recalculateCartTotals(voucherInput = '') {
  const cartItems = JSON.parse(localStorage.getItem('techzone_cart') || '[]');
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  
  // Validate voucher code
  const isVoucherValid = voucherInput.trim().toUpperCase() === 'TECH10';
  const discountRate = isVoucherValid ? 0.10 : 0.00;
  const discountAmount = subtotal * discountRate;
  
  const taxAmount = (subtotal - discountAmount) * 0.06; // 6% SST
  const grandTotal = subtotal - discountAmount + taxAmount;
  
  renderCartSummaryDOM({ subtotal, discountAmount, taxAmount, grandTotal, isVoucherValid });
}`
    },

    'cinema-booking': {
      title: 'ChungChungCinema: Interactive Seat Reservation Client',
      category: 'DESKTOP ENGINEERING // C# UWP & XAML',
      problem: 'Cinema ticket counters require responsive, glitch-free desktop applications capable of displaying dynamic auditorium seat layouts, preventing double-bookings, and processing concessions in real-time.',
      architecture: `<ul>
        <li><strong>Native Windows Application:</strong> Developed using C# and Universal Windows Platform (UWP) with rich XAML visual layouts.</li>
        <li><strong>Dynamic Seat Matrix:</strong> Multi-tier seat layout (Rows A to F, Columns 1 to 8) featuring color-coded visual states (Available, VIP Gold, Occupied, Selected).</li>
        <li><strong>Concessions &amp; Combo Cart:</strong> Integrated F&amp;B ordering module that tallies combos and computes Malaysian SST taxes dynamically.</li>
        <li><strong>Receipt &amp; Ticket Generation:</strong> Formats printable booking confirmations with unique transaction identifiers and seat manifests.</li>
      </ul>`,
      decisions: `<ul>
        <li><strong>XAML Data Binding:</strong> Utilizes ObservableCollection and INotifyPropertyChanged to ensure instant visual updates when seats are toggled.</li>
        <li><strong>State Array Representation:</strong> Bitmask/set-based seat state tracking guarantees constant time O(1) collision detection against occupied seats.</li>
        <li><strong>MVVM Pattern Separation:</strong> Decouples ticket calculation business logic from presentation XAML pages.</li>
      </ul>`,
      benchmarks: `<ul>
        <li><strong>Rendering Performance:</strong> Rock-solid 60 FPS rendering powered by native DirectWrite and Windows Composition engine.</li>
        <li><strong>Memory Footprint:</strong> Highly optimized memory footprint under 65MB during active booking flows.</li>
      </ul>`,
      codeSnippet: `// C# UWP seat selection handler and dynamic total recalculation
private void SeatButton_Click(object sender, RoutedEventArgs e)
{
    var button = sender as Button;
    if (button == null) return;
    
    string seatId = button.Tag.ToString();
    if (OccupiedSeats.Contains(seatId)) return; // Prevent double-booking

    if (SelectedSeats.Contains(seatId))
    {
        SelectedSeats.Remove(seatId);
        button.Style = (Style)Resources["AvailableSeatStyle"];
    }
    else
    {
        SelectedSeats.Add(seatId);
        button.Style = (Style)Resources["SelectedSeatStyle"];
    }
    
    RecalculateGrandTotal(ticketRate: 18.00m, taxRate: 0.06m);
}`
    }
  };

  function openSpecModal(projectKey) {
    const spec = projectSpecs[projectKey];
    if (!spec || !specModal) return;

    if (specModalCategory) specModalCategory.textContent = spec.category;
    if (specModalTitle) {
      if (spec.subtitle) {
        specModalTitle.innerHTML = `${escapeHtml(spec.title)}<div class="font-mono text-accent-gold" style="font-size: 0.84rem; font-weight: 600; margin-top: 4px;">${escapeHtml(spec.subtitle)}</div>`;
      } else {
        specModalTitle.textContent = spec.title;
      }
    }

    if (specModalBody) {
      specModalBody.innerHTML = `
        <div class="spec-block">
          <div class="spec-block-title font-mono">01 // PROBLEM STATEMENT &amp; OBJECTIVE</div>
          <div class="spec-block-body">${spec.problem}</div>
        </div>

        <div class="spec-grid-2col">
          <div class="spec-block">
            <div class="spec-block-title font-mono">02 // ARCHITECTURE &amp; DATA PIPELINE</div>
            <div class="spec-block-body">${spec.architecture}</div>
          </div>
          <div class="spec-block">
            <div class="spec-block-title font-mono">03 // KEY ENGINEERING DECISIONS</div>
            <div class="spec-block-body">${spec.decisions}</div>
          </div>
        </div>

        <div class="spec-block">
          <div class="spec-block-title font-mono">04 // EMPIRICAL BENCHMARKS &amp; TAKEAWAYS</div>
          <div class="spec-block-body">${spec.benchmarks}</div>
        </div>

        <div class="spec-block">
          <div class="spec-block-title font-mono">05 // PRODUCTION CODE / CONFIGURATION SIGNATURE</div>
          <pre class="spec-code-callout font-mono"><code>${escapeHtml(spec.codeSnippet)}</code></pre>
        </div>
      `;
    }

    specModal.classList.add('open');
    specModal.setAttribute('aria-hidden', 'false');
  }

  function closeSpecModal() {
    if (!specModal) return;
    specModal.classList.remove('open');
    specModal.setAttribute('aria-hidden', 'true');
  }

  inspectSpecBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const projectKey = btn.getAttribute('data-project');
      if (projectKey) openSpecModal(projectKey);
    });
  });

  if (closeSpecModalBtn) closeSpecModalBtn.addEventListener('click', closeSpecModal);
  if (specModalCloseFooter) specModalCloseFooter.addEventListener('click', closeSpecModal);

  if (specModal) {
    specModal.addEventListener('click', (e) => {
      if (e.target === specModal) closeSpecModal();
    });
  }

  // Global ESC key to close any active modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (specModal && specModal.classList.contains('open')) closeSpecModal();
    }
  });


  // =========================================================================
  // 13. Back to Top Smooth Scroll
  // =========================================================================
  const btnScrollTop = document.getElementById('btnScrollTop');
  if (btnScrollTop) {
    btnScrollTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }


  // =========================================================================
  // 14. Interactive Technology Cross-Filtering Engine
  // =========================================================================
  let activeTechFilter = null;

  const techToast = document.getElementById('techFilterToast');
  const tfActiveTech = document.getElementById('tfActiveTech');
  const tfMatchCount = document.getElementById('tfMatchCount');
  const btnTfJump = document.getElementById('btnTfJump');
  const btnTfClear = document.getElementById('btnTfClear');

  const domainTagSpans = document.querySelectorAll('.domain-tag-cloud span');
  const allProjectCards = document.querySelectorAll('.project-card');
  const allExperienceCards = document.querySelectorAll('.experience-card');
  const allLabTabs = document.querySelectorAll('.lab-tab');

  // Simulator tab technology associations
  const SIMULATOR_TECH_ASSOC = {
    'tab-ml-shap': [
      'python', 'fastapi', 'xgboost', 'shap', 'dice', 'xai', 'scikit-learn', 'scikitlearn',
      'machine learning', 'predictive', 'predictive analytics', 'explainable ai', 'hitl'
    ],
    'tab-stream-bi': [
      'power bi', 'powerbi', 'sql', 'mysql', 'excel', 'data visualisation', 'visualisation',
      'kpi', 'kpi tracking', 'dashboard', 'dashboard dev', 'data analysis', 'analytics', 'fintech'
    ],
    'tab-cinema-grid': [
      'c#', 'csharp', 'uwp', 'xaml', 'desktop engineering', 'desktop', 'algorithm',
      'pricing', 'fewd', 'is strategy', 'digital business strategy'
    ],
    'tab-resume-nlp': [
      'python', 'pymupdf', 'bm25', 'rag', 'rag concepts', 'nlp', 'data cleaning',
      'data preparation', 'cleansing', 'regex', 'streamlit', 'docker', 'machine learning'
    ]
  };

  // Normalization helper
  function cleanTechKey(str) {
    if (!str) return '';
    return str.toLowerCase().replace(/[^a-z0-9#+]/g, '');
  }

  // Synonym/family clusters for intelligent cross-referencing
  const TECH_CLUSTERS = {
    'python': ['python', 'fastapi', 'pymupdf', 'streamlit', 'xgboost', 'shap', 'scikitlearn', 'scikit-learn', 'regex'],
    'fastapi': ['fastapi', 'python', 'calibrated', 'xgboost', 'shap'],
    'javascript': ['javascript', 'js', 'react', 'electron', 'vite', 'fewd', 'typescript', 'bun', 'html5', 'css3'],
    'js': ['javascript', 'js', 'react', 'electron', 'vite', 'typescript'],
    'typescript': ['typescript', 'react', 'react 18', 'bun', 'tailwind'],
    'php': ['php', 'laravel', 'laravel 11', 'laravel 12', 'eloquent', 'mysql', 'xampp'],
    'laravel': ['laravel', 'laravel 11', 'laravel 12', 'php', 'eloquent', 'mysql', 'fastapi'],
    'c#': ['c#', 'csharp', 'uwp', 'xaml', 'desktop'],
    'csharp': ['c#', 'csharp', 'uwp', 'xaml', 'desktop'],
    'uwp': ['c#', 'uwp', 'xaml', 'desktop'],
    'mysql': ['mysql', 'sql', 'database', 'relational', 'eloquent', 'schema', 'sqlite'],
    'sql': ['sql', 'mysql', 'database', 'relational', 'schema', 'data cleaning'],
    'database': ['database', 'mysql', 'sql', 'firebase', 'firestore', 'schema'],
    'powerbi': ['power bi', 'powerbi', 'excel', 'bi', 'dashboard', 'visualisation', 'kpi', 'analytics'],
    'power bi': ['power bi', 'powerbi', 'excel', 'bi', 'dashboard', 'visualisation', 'kpi', 'analytics'],
    'excel': ['excel', 'power bi', 'kpi', 'analytics', 'visualisation', 'dashboard'],
    'react': ['react', 'react 18', 'typescript', 'tailwind', 'tailwindcss', 'bun', 'firebase', 'erp'],
    'electron': ['electron', 'electron 44', 'node', 'nodejs', 'ollama', 'local-first'],
    'docker': ['docker', 'container', 'streamlit', 'rag'],
    'shap': ['shap', 'dice', 'xai', 'explainable ai', 'explainable', 'xgboost', 'machine learning'],
    'xgboost': ['xgboost', 'shap', 'calibrated', 'machine learning', 'predictive'],
    'machinelearning': ['machine learning', 'ml', 'xgboost', 'shap', 'scikit-learn', 'scikitlearn', 'predictive', 'rag'],
    'explainableai': ['explainable ai', 'explainable', 'shap', 'dice', 'xai', 'calibrated'],
    'rag': ['rag', 'rag concepts', 'pymupdf', 'bm25', 'nlp', 'streamlit', 'docker'],
    'ragconcepts': ['rag', 'rag concepts', 'pymupdf', 'bm25', 'nlp'],
    'erp': ['erp', 'erp concepts', 'enterprise', 'react', 'firebase', 'bun', 'business'],
    'erpconcepts': ['erp', 'erp concepts', 'enterprise', 'react', 'firebase', 'bun'],
    'fintech': ['fintech', 'finance', 'loan', 'smart-lender', 'cashflow', 'pricing'],
    'kpi': ['kpi', 'kpi tracking', 'dashboard', 'visualisation', 'power bi', 'analytics'],
    'html5': ['html5', 'html', 'css3', 'bootstrap', 'fewd'],
    'css3': ['css3', 'tailwind', 'bootstrap', 'grid', 'html5'],
    'bootstrap': ['bootstrap', 'html5', 'css3', 'fewd', 'javascript'],
    'tailwind': ['tailwind', 'tailwindcss', 'react', 'laravel'],
    'git': ['git', 'github', 'version control'],
    'github': ['github', 'git', 'pages'],
    'datacleaning': ['cleaning', 'cleansing', 'data cleaning', 'data preparation', 'survey', 'regex'],
    'datacleansing': ['cleaning', 'cleansing', 'data cleaning', 'data preparation', 'survey', 'regex'],
    'datapreparation': ['preparation', 'cleaning', 'cleansing', 'data', 'regex']
  };

  // Fuzzy / cluster matcher between query string and target text
  function doesTechMatch(queryStr, targetText) {
    if (!queryStr || !targetText) return false;
    const qRaw = queryStr.toLowerCase().trim();
    const tRaw = targetText.toLowerCase().trim();
    if (qRaw === tRaw) return true;
    if (tRaw.includes(qRaw) || qRaw.includes(tRaw)) return true;

    const qClean = cleanTechKey(qRaw);
    const tClean = cleanTechKey(tRaw);
    if (qClean && tClean && (tClean.includes(qClean) || qClean.includes(tClean))) return true;

    // Check cluster
    const cluster = TECH_CLUSTERS[qClean] || TECH_CLUSTERS[qRaw];
    if (cluster) {
      for (const item of cluster) {
        const itemClean = cleanTechKey(item);
        if (tClean.includes(itemClean) || tRaw.includes(item)) return true;
      }
    }

    // Reverse check: target might have a cluster
    const targetCluster = TECH_CLUSTERS[tClean] || TECH_CLUSTERS[tRaw];
    if (targetCluster) {
      for (const item of targetCluster) {
        const itemClean = cleanTechKey(item);
        if (qClean.includes(itemClean) || qRaw.includes(item)) return true;
      }
    }

    return false;
  }

  function applyTechFilter(techName) {
    if (!techName) return 0;
    activeTechFilter = techName.trim();

    // Reset project category chips to 'All' so filtered projects aren't hidden by category chips
    const allChip = document.querySelector('.project-filter-strip .filter-chip[data-filter="all"]');
    if (allChip) {
      projectFilterChips.forEach(b => b.classList.remove('active'));
      allChip.classList.add('active');
    }

    let matchedProjectCount = 0;
    let matchedSimTabCount = 0;
    let matchedExp = false;

    // 1. Cross-reference Project Cards
    allProjectCards.forEach(card => {
      card.classList.remove('is-filtered-out'); // remove category hiding
      const tags = card.querySelectorAll('.tag-item');
      let cardMatched = false;

      tags.forEach(tag => {
        if (doesTechMatch(activeTechFilter, tag.textContent)) {
          tag.classList.add('matched-tech-tag');
          cardMatched = true;
        } else {
          tag.classList.remove('matched-tech-tag');
        }
      });

      // Also check card header / title / subtitle for broader context
      const cardTitle = card.querySelector('.project-title')?.textContent || '';
      const cardSub = card.querySelector('.project-subtitle')?.textContent || '';
      if (!cardMatched && (doesTechMatch(activeTechFilter, cardTitle) || doesTechMatch(activeTechFilter, cardSub))) {
        cardMatched = true;
      }

      if (cardMatched) {
        card.classList.remove('tech-dimmed');
        card.classList.add('tech-highlight');
        matchedProjectCount++;
      } else {
        card.classList.remove('tech-highlight');
        card.classList.add('tech-dimmed');
      }
    });

    // 2. Cross-reference Experience Card
    allExperienceCards.forEach(card => {
      const skillTags = card.querySelectorAll('.skill-tag');
      let expMatched = false;

      skillTags.forEach(tag => {
        if (doesTechMatch(activeTechFilter, tag.textContent)) {
          tag.classList.add('matched-tech-tag');
          expMatched = true;
        } else {
          tag.classList.remove('matched-tech-tag');
        }
      });

      const expBody = card.textContent || '';
      if (!expMatched && doesTechMatch(activeTechFilter, expBody)) {
        expMatched = true;
      }

      if (expMatched) {
        card.classList.remove('tech-dimmed');
        card.classList.add('tech-highlight');
        matchedExp = true;
      } else {
        card.classList.remove('tech-highlight');
        card.classList.add('tech-dimmed');
      }
    });

    // 3. Cross-reference Simulator Tabs
    allLabTabs.forEach(tab => {
      const tabId = tab.getAttribute('data-tab');
      const techList = SIMULATOR_TECH_ASSOC[tabId] || [];
      const isMatch = techList.some(t => doesTechMatch(activeTechFilter, t));

      if (isMatch) {
        tab.classList.add('tab-tech-match');
        matchedSimTabCount++;
      } else {
        tab.classList.remove('tab-tech-match');
      }
    });

    // 4. Update Domain Cloud Tags (.active-filter-tag)
    domainTagSpans.forEach(span => {
      if (doesTechMatch(activeTechFilter, span.textContent)) {
        span.classList.add('active-filter-tag');
      } else {
        span.classList.remove('active-filter-tag');
      }
    });

    // 5. Update Floating Toast Banner
    if (techToast) {
      if (tfActiveTech) tfActiveTech.textContent = activeTechFilter;
      if (tfMatchCount) {
        const parts = [];
        parts.push(`${matchedProjectCount} Project${matchedProjectCount === 1 ? '' : 's'}`);
        if (matchedSimTabCount > 0) parts.push(`${matchedSimTabCount} Sim`);
        if (matchedExp) parts.push(`1 Exp`);
        tfMatchCount.textContent = parts.join(' · ');
      }
      techToast.classList.add('active');
    }

    return matchedProjectCount + matchedSimTabCount + (matchedExp ? 1 : 0);
  }

  function clearTechFilter() {
    activeTechFilter = null;

    // Remove dimmed & highlighted from projects
    allProjectCards.forEach(card => {
      card.classList.remove('tech-dimmed', 'tech-highlight');
      card.querySelectorAll('.tag-item').forEach(tag => tag.classList.remove('matched-tech-tag'));
    });

    // Remove dimmed & highlighted from experience
    allExperienceCards.forEach(card => {
      card.classList.remove('tech-dimmed', 'tech-highlight');
      card.querySelectorAll('.skill-tag').forEach(tag => tag.classList.remove('matched-tech-tag'));
    });

    // Remove simulator tab highlights
    allLabTabs.forEach(tab => tab.classList.remove('tab-tech-match'));

    // Remove domain tag highlights
    domainTagSpans.forEach(span => span.classList.remove('active-filter-tag'));

    // Hide toast
    if (techToast) {
      techToast.classList.remove('active');
    }
  }

  // Bind clicks on domain tag cloud
  domainTagSpans.forEach(span => {
    span.addEventListener('click', () => {
      const tech = span.textContent.trim();
      if (activeTechFilter && activeTechFilter.toLowerCase() === tech.toLowerCase()) {
        clearTechFilter();
      } else {
        applyTechFilter(tech);
      }
    });
  });

  // Bind clicks on project card tag items
  document.querySelectorAll('.project-card .tag-item').forEach(tag => {
    tag.addEventListener('click', (e) => {
      e.stopPropagation();
      const tech = tag.textContent.trim();
      if (activeTechFilter && activeTechFilter.toLowerCase() === tech.toLowerCase()) {
        clearTechFilter();
      } else {
        applyTechFilter(tech);
      }
    });
  });

  // Bind clicks on experience skill tags
  document.querySelectorAll('.experience-card .skill-tag').forEach(tag => {
    tag.addEventListener('click', (e) => {
      e.stopPropagation();
      const tech = tag.textContent.trim();
      if (activeTechFilter && activeTechFilter.toLowerCase() === tech.toLowerCase()) {
        clearTechFilter();
      } else {
        applyTechFilter(tech);
      }
    });
  });

  // Toast actions
  if (btnTfClear) {
    btnTfClear.addEventListener('click', clearTechFilter);
  }

  if (btnTfJump) {
    btnTfJump.addEventListener('click', () => {
      const highlightedProject = document.querySelector('.project-card.tech-highlight');
      const matchingSimTab = document.querySelector('.lab-tab.tab-tech-match');
      const highlightedExp = document.querySelector('.experience-card.tech-highlight');

      if (highlightedProject) {
        highlightedProject.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else if (matchingSimTab) {
        const simSection = document.getElementById('simulation-lab');
        if (simSection) simSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (highlightedExp) {
        highlightedExp.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        const projSection = document.getElementById('projects');
        if (projSection) projSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  // Global ESC key to clear filter
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && activeTechFilter) {
      clearTechFilter();
    }
  });

});
