// Побажання для Роми
const greetings = [
    "Бажаю тобі сьогодні натхнення та креативності! 🎨",
    "Нехай твої ідеї стають реальністю! ✨",
    "Сьогодні буде день повний чудових картинок! 🖼️",
    "Бажаю знайти найкращі образи для своїх проектів! 🌟",
    "Нехай Майор Алєг Бакінскій допоможе тобі створити щось неймовірне! 🐕",
    "Бажаю продуктивного дня та гарних результатів! 💪",
    "Сьогодні все вийде якнайкраще! 🚀",
    "Нехай креативність не має меж! 🎭",
    "Бажаю знайти саме те, що шукаєш! 🔍",
    "Нехай кожна картинка буде кращою за попередню! 📸",
    "Бажаю натхнення від ранку до вечора! ☀️",
    "Сьогодні день великих відкриттів! 🌈",
    "Нехай твоя фантазія не має обмежень! 🦄",
    "Бажаю успіхів у всіх твоїх проектах! 🎯",
    "Сьогодні все буде просто ідеально! ⭐"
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

