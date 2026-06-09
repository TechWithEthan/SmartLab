/* =========================
   KPI COUNTERS
========================= */

document.querySelectorAll('.counter').forEach(counter => {

    const target = parseInt(counter.dataset.target);
    let count = 0;

    function updateCounter() {

        count += Math.ceil(target / 100);

        if (count < target) {
            counter.innerText = count.toLocaleString();
            requestAnimationFrame(updateCounter);
        } else {
            counter.innerText = target.toLocaleString();
        }
    }

    updateCounter();
});

/* =========================
   STUDENT GROWTH CHART
========================= */

const chart1 = new Chart(
    document.getElementById('chart1'),
    {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Students',
                data: [9000, 9800, 10500, 11200, 11900, 12458],
                borderColor: '#FFD700',
                backgroundColor: 'rgba(255,215,0,0.15)',
                fill: true,
                tension: 0.4,
                borderWidth: 3,
                pointRadius: 5
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: {
                        color: '#ffffff'
                    }
                }
            },
            scales: {
                y: {
                    ticks: {
                        color: '#ffffff'
                    }
                },
                x: {
                    ticks: {
                        color: '#ffffff'
                    }
                }
            }
        }
    }
);

/* =========================
   BUDGET DISTRIBUTION
========================= */

const chart2 = new Chart(
    document.getElementById('chart2'),
    {
        type: 'doughnut',
        data: {
            labels: [
                'Infrastructure',
                'Research',
                'Training',
                'Operations'
            ],
            datasets: [{
                data: [35, 25, 20, 20],
                backgroundColor: [
                    '#FFD700',
                    '#3B82F6',
                    '#10B981',
                    '#EF4444'
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: '#ffffff',
                        padding: 15
                    }
                }
            }
        }
    }
);

/* =========================
   REPORT GENERATION
========================= */

function generateReport() {

    const today = new Date();

    alert(
        `Executive Report Generated Successfully!\n\nDate: ${today.toLocaleDateString()}\nTime: ${today.toLocaleTimeString()}`
    );
}

/* =========================
   ACTIVE SIDEBAR MENU
========================= */

const currentPage = window.location.pathname.split('/').pop();

document.querySelectorAll('.menu a').forEach(link => {

    const page = link.getAttribute('href');

    if (page === currentPage) {
        link.classList.add('active');
    }
});

/* =========================
   LIVE CLOCK
========================= */

function updateClock() {

    const clock = document.getElementById('liveClock');

    if (clock) {
        clock.innerHTML = new Date().toLocaleString();
    }
}

setInterval(updateClock, 1000);
updateClock();

/* =========================
   REFRESH DASHBOARD
========================= */

function refreshDashboard() {

    location.reload();
}

/* =========================
   DARK MODE TOGGLE
========================= */

function toggleTheme() {

    document.body.classList.toggle('dark-mode');
}

/* =========================
   NOTIFICATION POPUP
========================= */

function showNotification(message) {

    const notification = document.createElement('div');

    notification.className = 'notification';
    notification.innerText = message;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

/* Example Notification */
setTimeout(() => {
    showNotification('Welcome Director! Dashboard Loaded Successfully.');
}, 1500);