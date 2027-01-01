// Переключатель RU / ქართული на страницах юридических документов.
// Подключается в <head> без defer, чтобы грузинский текст открывался без мигания русского.
(function () {
    var root = document.documentElement;

    function apply() {
        var lang = new URLSearchParams(location.search).get('lang') === 'ka' ? 'ka' : 'ru';
        root.lang = lang;
        document.title = root.getAttribute('data-title-' + lang);
        document.querySelectorAll('.lang-switch a').forEach(function (a) {
            if (a.hreflang === lang) a.setAttribute('aria-current', 'true');
            else a.removeAttribute('aria-current');
        });
    }

    apply();
    window.addEventListener('popstate', apply);

    document.addEventListener('DOMContentLoaded', function () {
        apply();
        document.querySelectorAll('.lang-switch a').forEach(function (a) {
            a.addEventListener('click', function (e) {
                if (e.metaKey || e.ctrlKey || e.shiftKey) return;
                e.preventDefault();
                if (a.hreflang === root.lang) return;
                history.pushState(null, '', location.pathname + (a.hreflang === 'ka' ? '?lang=ka' : ''));
                apply();
            });
        });
    });
})();
