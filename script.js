// Ждём полной загрузки HTML
document.addEventListener('DOMContentLoaded', function() {

    // --- 1. Переключение светлой/тёмной темы ---
    const themeToggle = document.getElementById('themeToggle');
    
    // Проверяем, есть ли сохранённая тема в localStorage
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-theme');
        themeToggle.textContent = '☀️ Светлая тема';
    }
    
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        const isDark = document.body.classList.contains('dark-theme');
        themeToggle.textContent = isDark ? '☀️ Светлая тема' : '🌙 Тёмная тема';
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });

    // --- 2. Показать/скрыть блок с контактами ---
    const contactsToggle = document.getElementById('contactsToggle');
    const contactsBlock = document.getElementById('contactsBlock');
    
    contactsToggle.addEventListener('click', () => {
        const isHidden = contactsBlock.classList.contains('hidden');
        if (isHidden) {
            contactsBlock.classList.remove('hidden');
            contactsToggle.textContent = '✖️ Скрыть контакты';
        } else {
            contactsBlock.classList.add('hidden');
            contactsToggle.textContent = '📞 Показать контакты';
        }
    });
});