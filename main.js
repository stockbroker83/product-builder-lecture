// --- Date and Round Calculation ---
function getNextDrawSaturday() {
    const now = new Date();
    const day = now.getDay(); // 0=Sun ~ 6=Sat
    const daysUntilSat = (6 - day + 7) % 7;

    const sat = new Date(now);
    sat.setHours(0, 0, 0, 0);

    if (daysUntilSat === 0) {
        // Today is Saturday - check if it's after draw time (20:35 KST)
        // For simplicity, we'll just use 20:35 local time or skip if it's late
        const h = now.getHours();
        const m = now.getMinutes();
        if (h > 20 || (h === 20 && m >= 35)) sat.setDate(sat.getDate() + 7);
    } else {
        sat.setDate(sat.getDate() + daysUntilSat);
    }
    return sat;
}

function calcRound(drawDate) {
    const firstDraw = new Date('2002-12-07');
    return Math.round((drawDate - firstDraw) / (7 * 24 * 3600000)) + 1;
}

function formatDate(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}.${m}.${day}`;
}

const now = new Date();
const nextSat = getNextDrawSaturday();
const round = calcRound(nextSat);

document.getElementById('today-date').textContent = formatDate(now);
document.getElementById('round-num').textContent = `No. ${round.toLocaleString()}`;
document.getElementById('draw-date').textContent = formatDate(nextSat);

// --- Slider Logic ---
const slider = document.getElementById('count-slider');
const countDisplay = document.getElementById('count-display');

slider.addEventListener('input', () => {
    countDisplay.textContent = slider.value;
});

// --- Lottery Number Generation ---
const setsContainer = document.getElementById('lotto-sets');
const generateBtn = document.getElementById('generate');

function getColorClass(n) {
    if (n <= 10) return 'yellow';
    if (n <= 20) return 'blue';
    if (n <= 30) return 'red';
    if (n <= 40) return 'gray';
    return 'green';
}

function generateSingleSet() {
    const set = new Set();
    while (set.size < 6) {
        set.add(Math.floor(Math.random() * 45) + 1);
    }
    return Array.from(set).sort((a, b) => a - b);
}

generateBtn.addEventListener('click', () => {
    const count = parseInt(slider.value);
    setsContainer.innerHTML = '';

    for (let i = 0; i < count; i++) {
        const numbers = generateSingleSet();
        const row = document.createElement('div');
        row.classList.add('lotto-row');

        numbers.forEach((num, j) => {
            const span = document.createElement('span');
            span.classList.add('number', getColorClass(num));
            
            // Animation delay based on row and number index
            setTimeout(() => {
                span.textContent = num;
                span.classList.add('animate');
            }, (i * 100) + (j * 50));
            
            row.appendChild(span);
        });

        setsContainer.appendChild(row);
    }
});
