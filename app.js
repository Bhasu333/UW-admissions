// ═══════════════════════════════════════
//  UW Compete — Application Logic
// ═══════════════════════════════════════

(function () {
    "use strict";

    // ── State ─────────────────────────
    const state = {
        gpa: 3.50,
        applicantType: "firstYear",
        residency: "inState",
        selectedMajors: [],
        selectedCourses: [],
    };

    // ── DOM References ────────────────
    const $ = (sel) => document.querySelector(sel);
    const $$ = (sel) => document.querySelectorAll(sel);

    const gpaSlider = $("#gpa-slider");
    const gpaInput = $("#gpa-input");
    const majorSearch = $("#major-search");
    const courseSearch = $("#course-search");
    const majorList = $("#major-list");
    const courseList = $("#course-list");
    const selectedMajorsEl = $("#selected-majors");
    const selectedCoursesEl = $("#selected-courses");
    const calculateBtn = $("#calculate-btn");
    const resultsSection = $("#results-section");
    const resultsGrid = $("#results-grid");

    // ── Initialize ────────────────────
    function init() {
        renderMajorList();
        renderCourseList();
        bindEvents();
        animateCounters();
    }

    // ── Animate Hero Counters ─────────
    function animateCounters() {
        const counters = $$("[data-count]");
        counters.forEach((el) => {
            const target = parseInt(el.dataset.count);
            let current = 0;
            const step = target / 60;
            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                el.textContent = Math.floor(current).toLocaleString();
            }, 20);
        });
    }

    // ── Render Major List ─────────────
    function renderMajorList() {
        const majors = state.applicantType === "firstYear" ? UW_ADMISSIONS_DATA.firstYearMajors : UW_ADMISSIONS_DATA.transferMajors;
        majorList.innerHTML = majors
            .map(
                (m) => `
      <div class="major-item" data-id="${m.id}">
        <div>${m.name}</div>
        <div class="major-item-meta">${m.college} · ${m.competitiveness}</div>
      </div>
    `
            )
            .join("");
    }

    // ── Render Course List ────────────
    function renderCourseList() {
        courseList.innerHTML = UW_ADMISSIONS_DATA.allCourses
            .map(
                (c) => `
      <div class="course-item" data-name="${c}">${c}</div>
    `
            )
            .join("");
    }

    // ── Bind Events ───────────────────
    function bindEvents() {
        // GPA
        gpaSlider.addEventListener("input", () => {
            state.gpa = parseFloat(gpaSlider.value);
            gpaInput.value = state.gpa.toFixed(2);
            updateCalcBtn();
        });

        gpaInput.addEventListener("input", () => {
            let val = parseFloat(gpaInput.value);
            if (isNaN(val)) return;
            val = Math.max(0, Math.min(4.0, val));
            state.gpa = val;
            gpaSlider.value = val;
            updateCalcBtn();
        });

        // Applicant Type
        $$(".applicant-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                $$(".applicant-btn").forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");
                state.applicantType = btn.dataset.value;
                state.selectedMajors = []; // Clear selected majors on switch
                renderMajorList();
                renderMajorChips();
                updateCalcBtn();
            });
        });

        // Residency
        $$(".residency-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                $$(".residency-btn").forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");
                state.residency = btn.dataset.value;
                updateCalcBtn();
            });
        });

        // Major search
        majorSearch.addEventListener("input", () => {
            const q = majorSearch.value.toLowerCase();
            majorList.querySelectorAll(".major-item").forEach((item) => {
                const name = item.textContent.toLowerCase();
                item.classList.toggle("hidden", !name.includes(q));
            });
        });

        // Major selection
        majorList.addEventListener("click", (e) => {
            const item = e.target.closest(".major-item");
            if (!item) return;
            const id = item.dataset.id;

            if (state.selectedMajors.includes(id)) {
                state.selectedMajors = state.selectedMajors.filter((m) => m !== id);
                item.classList.remove("selected");
            } else if (state.selectedMajors.length < 3) {
                state.selectedMajors.push(id);
                item.classList.add("selected");
            }
            renderMajorChips();
            updateCalcBtn();
        });

        // Course search
        courseSearch.addEventListener("input", () => {
            const q = courseSearch.value.toLowerCase();
            courseList.querySelectorAll(".course-item").forEach((item) => {
                const name = item.dataset.name.toLowerCase();
                item.classList.toggle("hidden", !name.includes(q));
            });
        });

        // Course selection
        courseList.addEventListener("click", (e) => {
            const item = e.target.closest(".course-item");
            if (!item) return;
            const name = item.dataset.name;

            if (state.selectedCourses.includes(name)) {
                state.selectedCourses = state.selectedCourses.filter((c) => c !== name);
                item.classList.remove("selected");
            } else {
                state.selectedCourses.push(name);
                item.classList.add("selected");
            }
            renderCourseChips();
            updateCalcBtn();
        });

        // Calculate
        calculateBtn.addEventListener("click", calculateScores);

        // Smooth scroll
        $("#start-btn").addEventListener("click", (e) => {
            e.preventDefault();
            $("#input-section").scrollIntoView({ behavior: "smooth" });
        });
    }

    // ── Render Chips ──────────────────
    function renderMajorChips() {
        const majors = state.applicantType === "firstYear" ? UW_ADMISSIONS_DATA.firstYearMajors : UW_ADMISSIONS_DATA.transferMajors;
        selectedMajorsEl.innerHTML = state.selectedMajors
            .map((id) => {
                const major = majors.find((m) => m.id === id);
                return `<span class="chip">${major.name}<button class="chip-remove" data-type="major" data-id="${id}">✕</button></span>`;
            })
            .join("");

        selectedMajorsEl.querySelectorAll(".chip-remove").forEach((btn) => {
            btn.addEventListener("click", () => {
                const id = btn.dataset.id;
                state.selectedMajors = state.selectedMajors.filter((m) => m !== id);
                majorList.querySelector(`[data-id="${id}"]`)?.classList.remove("selected");
                renderMajorChips();
                updateCalcBtn();
            });
        });
    }

    function renderCourseChips() {
        selectedCoursesEl.innerHTML = state.selectedCourses
            .map(
                (name) =>
                    `<span class="chip">${name}<button class="chip-remove" data-type="course" data-name="${name}">✕</button></span>`
            )
            .join("");

        selectedCoursesEl.querySelectorAll(".chip-remove").forEach((btn) => {
            btn.addEventListener("click", () => {
                const name = btn.dataset.name;
                state.selectedCourses = state.selectedCourses.filter((c) => c !== name);
                courseList.querySelector(`[data-name="${name}"]`)?.classList.remove("selected");
                renderCourseChips();
                updateCalcBtn();
            });
        });
    }

    // ── Update Calculate Button ───────
    function updateCalcBtn() {
        calculateBtn.disabled = state.selectedMajors.length === 0;
    }

    // ═══════════════════════════════════
    //  SCORING ALGORITHM
    // ═══════════════════════════════════
    function calculateScore(major) {
        const weights = {
            gpa: 0.40,
            courses: 0.30,
            residency: 0.15,
            selectivity: 0.15,
        };

        // 1. GPA Score (0-100)
        const gpaDiff = state.gpa - major.avgGPA;
        let gpaScore;
        if (gpaDiff >= 0.1) {
            gpaScore = 95 + Math.min(gpaDiff * 20, 5); // Above avg
        } else if (gpaDiff >= 0) {
            gpaScore = 80 + gpaDiff * 150;
        } else if (gpaDiff >= -0.2) {
            gpaScore = 60 + (gpaDiff + 0.2) * 100;
        } else if (gpaDiff >= -0.5) {
            gpaScore = 30 + (gpaDiff + 0.5) * 100;
        } else {
            gpaScore = Math.max(5, 30 + gpaDiff * 40);
        }
        gpaScore = Math.max(0, Math.min(100, gpaScore));

        // 2. Course Match Score (0-100)
        const allRelevant = [...major.requiredCourses, ...major.recommendedCourses];
        const uniqueRelevant = [...new Set(allRelevant)];
        const matchedRequired = major.requiredCourses.filter((c) =>
            state.selectedCourses.includes(c)
        ).length;
        const matchedRecommended = major.recommendedCourses.filter((c) =>
            state.selectedCourses.includes(c)
        ).length;

        const requiredPct =
            major.requiredCourses.length > 0
                ? matchedRequired / major.requiredCourses.length
                : 1;
        const recommendedPct =
            major.recommendedCourses.length > 0
                ? matchedRecommended / major.recommendedCourses.length
                : 1;

        const courseScore = Math.min(100, (requiredPct * 70 + recommendedPct * 30));

        // 3. Residency Score (0-100)
        const rate = major.acceptanceRate[state.residency] || 0.3;
        const bestRate = major.acceptanceRate.inState || 0.5;
        const residencyScore = Math.min(100, (rate / bestRate) * 80 + 20);

        // 4. Selectivity Score (0-100) — higher is EASIER to get in
        const selectivityScore = Math.min(100, rate * 120 + 10);

        // Weighted total
        const totalScore = Math.round(
            gpaScore * weights.gpa +
            courseScore * weights.courses +
            residencyScore * weights.residency +
            selectivityScore * weights.selectivity
        );

        // Missing courses
        const missingRequired = major.requiredCourses.filter(
            (c) => !state.selectedCourses.includes(c)
        );
        const missingRecommended = major.recommendedCourses.filter(
            (c) => !state.selectedCourses.includes(c)
        );

        // GPA target
        let gpaTarget = null;
        if (state.gpa < major.avgGPA) {
            gpaTarget = major.avgGPA;
        }

        return {
            total: Math.max(0, Math.min(100, totalScore)),
            gpaScore: Math.round(gpaScore),
            courseScore: Math.round(courseScore),
            residencyScore: Math.round(residencyScore),
            selectivityScore: Math.round(selectivityScore),
            missingRequired,
            missingRecommended,
            gpaTarget,
            matchedRequired,
            totalRequired: major.requiredCourses.length,
            matchedRecommended,
            totalRecommended: major.recommendedCourses.length,
        };
    }

    // ── Get Score Label & Color ───────
    function getScoreInfo(score) {
        if (score >= 85) return { label: "Very Strong", color: "#4ADE80", gradient: "linear-gradient(135deg, #22C55E, #4ADE80)" };
        if (score >= 70) return { label: "Strong", color: "#60A5FA", gradient: "linear-gradient(135deg, #3B82F6, #60A5FA)" };
        if (score >= 50) return { label: "Moderate", color: "#FBBF24", gradient: "linear-gradient(135deg, #F59E0B, #FBBF24)" };
        if (score >= 30) return { label: "Below Average", color: "#FB923C", gradient: "linear-gradient(135deg, #F97316, #FB923C)" };
        return { label: "Low", color: "#F87171", gradient: "linear-gradient(135deg, #EF4444, #F87171)" };
    }

    // ── Calculate & Render Scores ─────
    function calculateScores() {
        const majors = state.applicantType === "firstYear" ? UW_ADMISSIONS_DATA.firstYearMajors : UW_ADMISSIONS_DATA.transferMajors;
        const results = state.selectedMajors.map((id) => {
            const major = majors.find((m) => m.id === id);
            const score = calculateScore(major);
            return { major, score };
        });

        renderResults(results);

        resultsSection.classList.remove("hidden");
        setTimeout(() => {
            resultsSection.scrollIntoView({ behavior: "smooth" });
        }, 100);
    }

    // ── Render Results ────────────────
    function renderResults(results) {
        resultsGrid.innerHTML = results
            .map(({ major, score }) => {
                const info = getScoreInfo(score.total);
                const circumference = 2 * Math.PI * 70; // r=70
                const offset = circumference - (score.total / 100) * circumference;
                const rate = major.acceptanceRate[state.residency];

                return `
        <div class="result-card">
          <div class="result-major-name">${major.name}</div>
          <div class="result-college">${major.college}</div>

          <!-- Score Gauge -->
          <div class="score-gauge">
            <svg width="180" height="180" viewBox="0 0 180 180">
              <circle class="gauge-bg" cx="90" cy="90" r="70"/>
              <circle class="gauge-fill" cx="90" cy="90" r="70"
                stroke="${info.color}"
                stroke-dasharray="${circumference}"
                stroke-dashoffset="${circumference}"
                data-offset="${offset}"/>
            </svg>
            <div class="score-value">
              <span class="score-number" style="color:${info.color}" data-target="${score.total}">0</span>
              <span class="score-label" style="color:${info.color}">${info.label}</span>
            </div>
          </div>

          <!-- Admission Info -->
          <div class="admission-info">
            <div class="info-item">
              <div class="info-label">Acceptance Rate</div>
              <div class="info-value">${(rate * 100).toFixed(0)}%</div>
            </div>
            <div class="info-item">
              <div class="info-label">Avg Admitted GPA</div>
              <div class="info-value">${major.avgGPA.toFixed(2)}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Admission Type</div>
              <div class="info-value" style="font-size:0.8rem">${major.admissionType}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Your GPA</div>
              <div class="info-value" style="color:${state.gpa >= major.avgGPA ? 'var(--success)' : 'var(--warning)'}">${state.gpa.toFixed(2)}</div>
            </div>
          </div>

          <!-- Breakdown -->
          <div class="breakdown">
            ${renderBreakdownBar("GPA Match", score.gpaScore, info.color)}
            ${renderBreakdownBar("Course Match", score.courseScore, "#60A5FA")}
            ${renderBreakdownBar("Major Selectivity", score.selectivityScore, "#F0ABFC")}
          </div>

          <!-- Recommendations -->
          <div class="recommendations">
            <div class="rec-title">📋 Recommendations</div>
            ${score.gpaTarget ? `<div class="rec-item"><span class="rec-icon">📈</span> Target GPA: <span class="rec-highlight">${score.gpaTarget.toFixed(2)}+</span> (currently ${state.gpa.toFixed(2)})</div>` : `<div class="rec-item"><span class="rec-icon">✅</span> Your GPA is at or above the admitted average!</div>`}
            <div class="rec-item"><span class="rec-icon">📚</span> Required courses: <span class="rec-highlight">${score.matchedRequired}/${score.totalRequired}</span> completed</div>
            ${score.missingRequired.length > 0 ? `<div class="rec-item"><span class="rec-icon">⚠️</span> Missing: ${score.missingRequired.slice(0, 4).join(", ")}${score.missingRequired.length > 4 ? ` +${score.missingRequired.length - 4} more` : ""}</div>` : ""}
            ${major.notes ? `<div class="rec-item"><span class="rec-icon">💡</span> ${major.notes}</div>` : ""}
          </div>
        </div>
      `;
            })
            .join("");

        // Animate gauges and numbers
        requestAnimationFrame(() => {
            setTimeout(() => {
                resultsGrid.querySelectorAll(".gauge-fill").forEach((el) => {
                    el.style.strokeDashoffset = el.dataset.offset;
                });

                resultsGrid.querySelectorAll(".score-number").forEach((el) => {
                    const target = parseInt(el.dataset.target);
                    animateNumber(el, 0, target, 1200);
                });

                resultsGrid.querySelectorAll(".breakdown-fill").forEach((el) => {
                    el.style.width = el.dataset.width;
                });
            }, 200);
        });
    }

    function renderBreakdownBar(name, value, color) {
        return `
      <div class="breakdown-item">
        <div class="breakdown-header">
          <span class="breakdown-name">${name}</span>
          <span class="breakdown-value">${value}/100</span>
        </div>
        <div class="breakdown-bar">
          <div class="breakdown-fill" data-width="${value}%" style="background:${color}"></div>
        </div>
      </div>
    `;
    }

    function animateNumber(el, start, end, duration) {
        const startTime = performance.now();
        function update(now) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
            el.textContent = Math.round(start + (end - start) * eased);
            if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
    }

    // ── Start ─────────────────────────
    document.addEventListener("DOMContentLoaded", init);
})();
