// =========================================
// GLOBAL VARIABLES
// =========================================

let radarChart = null;

// =========================================
// PERCENTILE CALCULATION
// =========================================

function calculatePercentile(score) {

    if (score >= 130) return 99.95;
    if (score >= 120) return 99.80;
    if (score >= 110) return 99.50;
    if (score >= 100) return 99.00;
    if (score >= 90) return 98.00;
    if (score >= 80) return 96.50;
    if (score >= 70) return 94.00;
    if (score >= 60) return 90.00;
    if (score >= 50) return 85.00;
    if (score >= 40) return 75.00;
    if (score >= 30) return 65.00;
    if (score >= 20) return 50.00;

    return 30.00;
}

// =========================================
// ANIMATED PERCENTILE COUNTER
// =========================================

function animatePercentile(target) {

    const display = document.getElementById("percentileDisplay");

    let current = 0;

    const duration = 1500;

    const increment = target / (duration / 20);

    const timer = setInterval(() => {

        current += increment;

        if (current >= target) {

            current = target;

            clearInterval(timer);
        }

        display.innerText = current.toFixed(2);

    }, 20);
}

// =========================================
// SECTION ANALYSIS
// =========================================

function getSectionAnalysis(sectionName, score) {

    let status = "";
    let color = "";
    let suggestion = "";

    if (score >= 35) {

        status = "Strong";

        color = "#10b981";

        suggestion = "Maintain your current performance and focus on mock optimization.";
    }

    else if (score >= 20) {

        status = "Average";

        color = "#f59e0b";

        suggestion = "Practice sectional tests regularly to improve consistency.";
    }

    else {

        status = "Needs Improvement";

        color = "#ef4444";

        suggestion = "Revise fundamentals and increase daily practice.";
    }

    return `
        <h4>${sectionName}</h4>

        <p><strong>Score:</strong> ${score}</p>

        <p>
            <strong>Status:</strong>
            <span style="color:${color}; font-weight:700;">
                ${status}
            </span>
        </p>

        <p>${suggestion}</p>
    `;
}

// =========================================
// RECOMMENDATIONS ENGINE
// =========================================

function generateRecommendation(totalScore) {

    if (totalScore >= 100) {

        return `
            <ul>
                <li>Target 99+ percentile through advanced mocks.</li>
                <li>Focus on minimizing silly mistakes.</li>
                <li>Improve time allocation strategy.</li>
                <li>Analyze every mock deeply.</li>
            </ul>
        `;
    }

    if (totalScore >= 70) {

        return `
            <ul>
                <li>Increase mock frequency.</li>
                <li>Strengthen weak sections.</li>
                <li>Improve question selection strategy.</li>
                <li>Work on speed and accuracy.</li>
            </ul>
        `;
    }

    return `
        <ul>
            <li>Build strong fundamentals.</li>
            <li>Focus on Arithmetic and Algebra.</li>
            <li>Read daily for VARC improvement.</li>
            <li>Solve at least 2 DILR sets every day.</li>
        </ul>
    `;
}

// =========================================
// CREATE RADAR CHART
// =========================================

function createRadarChart(varc, dilr, qa) {

    const ctx = document.getElementById("radarChart");

    if (radarChart) {

        radarChart.destroy();
    }

    radarChart = new Chart(ctx, {

        type: "radar",

        data: {

            labels: [

                "VARC",
                "DILR",
                "QA"
            ],

            datasets: [

                {
                    label: "Your Performance",

                    data: [

                        varc,
                        dilr,
                        qa
                    ],

                    backgroundColor:
                        "rgba(99,102,241,0.3)",

                    borderColor:
                        "#6366f1",

                    borderWidth: 3,

                    pointBackgroundColor:
                        "#8b5cf6",

                    pointRadius: 5
                }
            ]
        },

        options: {

            responsive: true,

            plugins: {

                legend: {

                    labels: {

                        color: "#ffffff"
                    }
                }
            },

            scales: {

                r: {

                    suggestedMin: 0,

                    suggestedMax: 60,

                    ticks: {

                        color: "#ffffff"
                    },

                    pointLabels: {

                        color: "#ffffff"
                    },

                    grid: {

                        color: "rgba(255,255,255,0.2)"
                    }
                }
            }
        }
    });
}

// =========================================
// PREDICT BUTTON
// =========================================

document
    .getElementById("predictBtn")
    .addEventListener("click", () => {

        const varc =
            Number(document.getElementById("varc").value);

        const dilr =
            Number(document.getElementById("dilr").value);

        const qa =
            Number(document.getElementById("qa").value);

        if (
            isNaN(varc) ||
            isNaN(dilr) ||
            isNaN(qa)
        ) {

            alert("Please enter valid scores.");

            return;
        }

        const totalScore =
            varc + dilr + qa;

        const percentile =
            calculatePercentile(totalScore);

        animatePercentile(percentile);

        document
            .getElementById("totalScoreDisplay")
            .innerText =
            `Total Score: ${totalScore}`;

        document
            .getElementById("varcAnalysis")
            .innerHTML =
            getSectionAnalysis(
                "VARC",
                varc
            );

        document
            .getElementById("dilrAnalysis")
            .innerHTML =
            getSectionAnalysis(
                "DILR",
                dilr
            );

        document
            .getElementById("qaAnalysis")
            .innerHTML =
            getSectionAnalysis(
                "QA",
                qa
            );

        document
            .getElementById("recommendations")
            .innerHTML =
            generateRecommendation(
                totalScore
            );

        createRadarChart(
            varc,
            dilr,
            qa
        );
    });

// =========================================
// COUNTDOWN TIMER
// =========================================

function updateCountdown() {

    const examDate =
        new Date(
            "November 29, 2026 09:00:00"
        );

    const now =
        new Date();

    const difference =
        examDate - now;

    const days =
        Math.floor(
            difference /
            (1000 * 60 * 60 * 24)
        );

    const hours =
        Math.floor(
            (
                difference %
                (1000 * 60 * 60 * 24)
            ) /
            (1000 * 60 * 60)
        );

    const minutes =
        Math.floor(
            (
                difference %
                (1000 * 60 * 60)
            ) /
            (1000 * 60)
        );

    const seconds =
        Math.floor(
            (
                difference %
                (1000 * 60)
            ) /
            1000
        );

    document.getElementById("days").innerText =
        days;

    document.getElementById("hours").innerText =
        hours;

    document.getElementById("minutes").innerText =
        minutes;

    document.getElementById("seconds").innerText =
        seconds;
}

setInterval(
    updateCountdown,
    1000
);

updateCountdown();

// =========================================
// DARK MODE TOGGLE
// =========================================

const themeButton =
    document.getElementById("themeToggle");

themeButton.addEventListener(
    "click",
    () => {

        document.body.classList.toggle(
            "light-mode"
        );

        if (
            document.body.classList.contains(
                "light-mode"
            )
        ) {

            themeButton.innerHTML =
                '<i class="bi bi-sun-fill"></i>';
        }

        else {

            themeButton.innerHTML =
                '<i class="bi bi-moon-stars-fill"></i>';
        }
    }
);

// =========================================
// STAT COUNTER ANIMATION
// =========================================

function animateNumber(
    id,
    start,
    end,
    duration
) {

    const element =
        document.getElementById(id);

    let current =
        start;

    const increment =
        (end - start) /
        (duration / 20);

    const timer =
        setInterval(() => {

            current += increment;

            if (current >= end) {

                current = end;

                clearInterval(timer);
            }

            element.innerText =
                Math.floor(current) + "+";

        }, 20);
}

animateNumber(
    "applicantsCounter",
    0,
    300000,
    2000
);

// =========================================
// PAGE LOAD EFFECT
// =========================================

window.addEventListener(
    "load",
    () => {

        document.body.style.opacity = "1";
    }
);