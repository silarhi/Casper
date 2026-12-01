/* Light / dark toggle: the color scheme setting until the visitor picks one, then their choice, saved */
(function () {
    const toggles = document.querySelectorAll('.gh-theme-toggle');
    if (!toggles.length) return;

    const root = document.documentElement;
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

    function isDark() {
        return root.classList.contains('dark-mode') || (root.classList.contains('auto-color') && systemDark.matches);
    }

    function sync() {
        toggles.forEach(function (toggle) {
            toggle.setAttribute('aria-pressed', String(isDark()));
        });
    }

    toggles.forEach(function (toggle) {
        toggle.addEventListener('click', function () {
            const theme = isDark() ? 'light' : 'dark';
            try {
                localStorage.setItem('theme', theme);
            } catch (e) {}
            root.classList.remove('auto-color');
            root.classList.toggle('dark-mode', 'dark' === theme);
            sync();
        });
    });

    // While no choice is saved, auto-color follows the system theme through CSS: only the pressed state needs updating
    systemDark.addEventListener('change', sync);
    sync();
})();
