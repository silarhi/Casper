/* Sticky header: flag the body once the page scrolls under the header (past the cover on the homepage) */
(function () {
    const head = document.getElementById('gh-head');
    if (!head) return;

    const cover = document.querySelector('.site-header-content');

    function update() {
        const limit = cover ? cover.offsetTop + cover.offsetHeight - head.offsetHeight : 0;
        document.body.classList.toggle('is-head-scrolled', window.scrollY > limit);
    }

    window.addEventListener('scroll', update, {passive: true});
    window.addEventListener('resize', update);
    update();
})();
