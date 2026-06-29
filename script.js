document.addEventListener('DOMContentLoaded', () => {
    // --- Элементы DOM ---
    const themeToggle = document.getElementById('theme-toggle');
    const iconLight = document.querySelector('.icon-light');
    const iconDark = document.querySelector('.icon-dark');

    const loadingScreen = document.getElementById('loading-screen');
    const mainContent = document.getElementById('main-content');
    const loadingText = document.getElementById('loading-text');
    const progressFill = document.getElementById('progress-fill');
    const progressText = document.getElementById('progress-text');
    const reloadBtn = document.getElementById('reload-btn');

    // --- Логика переключения темы ---
    const initTheme = () => {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        updateThemeIcon(savedTheme);
    };

    const updateThemeIcon = (theme) => {
        if (theme === 'dark') {
            iconLight.classList.add('hidden');
            iconDark.classList.remove('hidden');
        } else {
            iconLight.classList.remove('hidden');
            iconDark.classList.add('hidden');
        }
    };

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';

        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });

    // --- Логика симуляции загрузки ---
    const loadingMessages = [
        "Подключение к серверу...",
        "Загрузка каналов...",
        "Получение сообщений...",
        "Синхронизация данных...",
        "Почти готово..."
    ];

    let progressInterval;

    const startLoading = () => {
        // Сброс состояния
        let progress = 0;
        let msgIndex = 0;

        loadingScreen.classList.remove('hidden');
        mainContent.classList.add('hidden');
        progressFill.style.width = '0%';
        progressText.textContent = '0%';
        loadingText.textContent = loadingMessages[0];

        // Очистка предыдущего интервала, если он был
        clearInterval(progressInterval);

        // Симуляция прогресса
        progressInterval = setInterval(() => {
            // Добавляем случайное значение для реалистичности (от 1 до 5%)
            const increment = Math.random() * 4 + 1;
            progress = Math.min(progress + increment, 100);

            // Обновляем UI
            progressFill.style.width = `${progress}%`;
            progressText.textContent = `${Math.round(progress)}%`;

            // Меняем текст в зависимости от прогресса
            const targetIndex = Math.floor((progress / 100) * loadingMessages.length);
            if (targetIndex !== msgIndex && targetIndex < loadingMessages.length) {
                msgIndex = targetIndex;
                loadingText.textContent = loadingMessages[msgIndex];
            }

            // Завершение загрузки
            if (progress >= 100) {
                clearInterval(progressInterval);
                setTimeout(finishLoading, 500); // Небольшая задержка перед скрытием
            }
        }, 150);
    };

    const finishLoading = () => {
        loadingScreen.classList.add('hidden');
        mainContent.classList.remove('hidden');
    };

    // --- Обработчики событий ---
    reloadBtn.addEventListener('click', startLoading);

    // --- Инициализация ---
    initTheme();
    startLoading(); // Автоматически запускаем загрузку при открытии страницы
});
