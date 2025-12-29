// Побажання для Роми
const greetings = [
    "Рома, бажаю тобі сьогодні страсті та пристрасті! 🔥",
    "Нехай цей день буде сповнений романтики та ніжності! 💕",
    "Бажаю тобі знайти найгарячіші образи для своїх фантазій! 🌶️",
    "Нехай твої мрії стають реальністю, найсміливіші! ✨",
    "Рома, сьогодні буде день повний задоволення та насолоди! 😈",
    "Бажаю тобі знайти саме те, що розпалює твою уяву! 🔥",
    "Нехай кожна картинка буде ще більш привабливою! 💋",
    "Рома, бажаю тобі вечора сповненого пристрасті! 🌙",
    "Нехай твоя фантазія не має меж, найсміливіша! 🦋",
    "Бажаю тобі знайти найсексуальніші образи! 💎",
    "Рома, сьогодні день великих відкриттів та нових вражень! 🌈",
    "Нехай цей день буде сповнений романтики та бажання! 💖",
    "Бажаю тобі знайти саме те, що тебе збуджує! 🔥",
    "Рома, нехай твої мрії стають реальністю! ✨",
    "Бажаю тобі вечора сповненого пристрасті та ніжності! 🌹",
    "Нехай кожна картинка розпалює твою уяву ще більше! 💋",
    "Рома, бажаю тобі знайти найгарячіші та найсміливіші образи! 🔥",
    "Нехай цей день буде сповнений задоволення та насолоди! 😍",
    "Бажаю тобі вечора, який запам'ятається надовго! 🌟",
    "Рома, нехай твоя фантазія не має обмежень! 🦄"
];

let currentImageUrl = '';

// Показуємо побажання при завантаженні
window.addEventListener('DOMContentLoaded', () => {
    showGreeting();
});

function showGreeting() {
    const modal = document.getElementById('greetingModal');
    const greetingText = document.getElementById('greetingText');
    
    const randomGreeting = greetings[Math.floor(Math.random() * greetings.length)];
    greetingText.textContent = randomGreeting;
    
    modal.classList.remove('hidden');
}

function closeGreeting() {
    const modal = document.getElementById('greetingModal');
    modal.classList.add('hidden');
}

async function generateImage() {
    const promptInput = document.getElementById('promptInput');
    const prompt = promptInput.value.trim();
    
    if (!prompt) {
        alert('Будь ласка, введіть опис для генерації картинки!');
        return;
    }
    
    const loading = document.getElementById('loading');
    const resultSection = document.getElementById('resultSection');
    const generateBtn = document.querySelector('.generate-btn');
    
    // Показуємо завантаження
    loading.style.display = 'block';
    resultSection.style.display = 'none';
    generateBtn.disabled = true;
    
    try {
        const response = await fetch('/api/generate-image', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ prompt })
        });
        
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.error || 'Помилка при генерації');
        }
        
        // Показуємо результат
        currentImageUrl = data.imageUrl;
        document.getElementById('generatedImage').src = data.imageUrl;
        resultSection.style.display = 'block';
        
    } catch (error) {
        alert('Помилка: ' + error.message);
        console.error('Помилка:', error);
    } finally {
        loading.style.display = 'none';
        generateBtn.disabled = false;
    }
}

function downloadImage() {
    if (!currentImageUrl) return;
    
    const link = document.createElement('a');
    link.href = currentImageUrl;
    link.download = 'generated-image.png';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function generateAgain() {
    const promptInput = document.getElementById('promptInput');
    promptInput.focus();
    generateImage();
}

// Дозволяємо генерацію по Enter (Ctrl+Enter)
document.getElementById('promptInput').addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'Enter') {
        generateImage();
    }
});

