document.addEventListener('DOMContentLoaded', () => {
    const toggleButton = document.getElementById('theme-toggle');
    const body = document.body;
    // التحقق من الإعدادات المفضلة للجهاز (إذا لم يتم التحديد في localStorage)
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const currentTheme = localStorage.getItem('theme');

    // 1. تحديد الثيم المبدئي
    let initialTheme = 'light-mode';

    if (currentTheme) {
        // إذا كان هناك ثيم محفوظ، نستخدمه
        initialTheme = currentTheme;
    } else if (prefersDark) {
        // إذا لم يكن هناك ثيم محفوظ، نستخدم تفضيلات الجهاز (Dark/Light)
        initialTheme = 'dark-mode';
    }

    // تطبيق الثيم المبدئي
    if (initialTheme === 'dark-mode') {
        body.classList.add('dark-mode');
    }
    updateToggleButton(initialTheme);


    // 2. تحديث أيقونة الزر (قمر ليل/شمس نهار)
    function updateToggleButton(theme) {
        if (toggleButton) {
            const icon = toggleButton.querySelector('i');
            if (icon) {
                if (theme === 'dark-mode') {
                    icon.classList.remove('fa-moon');
                    icon.classList.add('fa-sun');
                } else {
                    icon.classList.remove('fa-sun');
                    icon.classList.add('fa-moon');
                }
            }
        }
    }

    // 3. معالج حدث النقر لتبديل الوضع
    if (toggleButton) {
        toggleButton.addEventListener('click', () => {
            const isDarkMode = body.classList.contains('dark-mode');

            if (isDarkMode) {
                // التحويل إلى Light Mode
                body.classList.remove('dark-mode');
                localStorage.setItem('theme', 'light-mode');
                updateToggleButton('light-mode');
            } else {
                // التحويل إلى Dark Mode
                body.classList.add('dark-mode');
                localStorage.setItem('theme', 'dark-mode');
                updateToggleButton('dark-mode');
            }
        });
    }
});