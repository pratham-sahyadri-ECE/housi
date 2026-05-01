let availableNumbers = [];
let drawnNumbers = [];

function initializeNumbers() {
    availableNumbers = Array.from({ length: 90 }, (_, i) => i + 1);
    drawnNumbers = [];
    updateNumberGrid();
    document.getElementById('currentNumber').textContent = '-';
    document.getElementById('generateBtn').disabled = false;
    document.getElementById('resetBtn').style.display = 'none';
}

function updateNumberGrid() {
    const grid = document.getElementById('numberGrid');
    grid.innerHTML = '';
    
    for (let i = 1; i <= 90; i++) {
        const cell = document.createElement('div');
        cell.className = 'number-cell';
        cell.textContent = i;
        
        if (drawnNumbers.includes(i)) {
            cell.classList.add('drawn');
        }
        
        grid.appendChild(cell);
    }
}

function generateRandomNumber() {
    if (availableNumbers.length === 0) {
        alert('All numbers have been drawn!');
        document.getElementById('generateBtn').disabled = true;
        return;
    }
    
    const randomIndex = Math.floor(Math.random() * availableNumbers.length);
    const drawnNumber = availableNumbers[randomIndex];
    
    availableNumbers.splice(randomIndex, 1);
    drawnNumbers.push(drawnNumber);
    
    document.getElementById('currentNumber').textContent = drawnNumber;
    updateNumberGrid();
    
    if (availableNumbers.length === 0) {
        document.getElementById('generateBtn').disabled = true;
        document.getElementById('resetBtn').style.display = 'inline-block';
    }
}

document.getElementById('generateBtn').addEventListener('click', generateRandomNumber);
document.getElementById('resetBtn').addEventListener('click', initializeNumbers);

initializeNumbers();
