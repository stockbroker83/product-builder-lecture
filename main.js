
const generateBtn = document.getElementById('generate');
const setsContainer = document.getElementById('lotto-sets');

const generateNumbers = () => {
    const numbers = new Set();
    while (numbers.size < 6) {
        numbers.add(Math.floor(Math.random() * 45) + 1);
    }
    return Array.from(numbers).sort((a, b) => a - b);
};

generateBtn.addEventListener('click', () => {
    setsContainer.innerHTML = '';

    for (let i = 0; i < 5; i++) {
        const numbers = generateNumbers();
        const row = document.createElement('div');
        row.classList.add('lotto-numbers');

        numbers.forEach((num, index) => {
            const span = document.createElement('span');
            span.classList.add('number');
            if (num <= 10) span.classList.add('yellow');
            else if (num <= 20) span.classList.add('blue');
            else if (num <= 30) span.classList.add('red');
            else if (num <= 40) span.classList.add('gray');
            else span.classList.add('green');
            setTimeout(() => {
                span.textContent = num;
                span.classList.add('animate');
            }, (i * 6 + index) * 80);
            row.appendChild(span);
        });

        setsContainer.appendChild(row);
    }
});
