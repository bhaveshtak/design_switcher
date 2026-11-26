// script.js – theme selector with thumbnail clicks, fade transition, and demo form handling

document.addEventListener('DOMContentLoaded', function () {
    const body = document.body;
    const select = document.getElementById('theme-select'); // may be hidden but keep for fallback
    const thumbsContainer = document.getElementById('theme-thumbs');

    // Helper: remove any existing theme-* classes
    const clearThemes = () => {
        body.className = body.className
            .split(' ')
            .filter(cls => !cls.startsWith('theme-'))
            .join(' ')
            .trim();
    };

    // Set theme with optional fade animation
    const setTheme = (theme, animate = true) => {
        if (animate) {
            body.classList.add('theme-fade');
            setTimeout(() => {
                clearThemes();
                body.classList.add(`theme-${theme}`);
                try { localStorage.setItem('selectedTheme', theme); } catch (e) {}
                body.classList.remove('theme-fade');
            }, 400); // matches CSS transition
        } else {
            clearThemes();
            body.classList.add(`theme-${theme}`);
            try { localStorage.setItem('selectedTheme', theme); } catch (e) {}
        }
    };

    // Load saved theme on page load (no animation)
    const loadSavedTheme = () => {
        try {
            const saved = localStorage.getItem('selectedTheme');
            if (saved) {
                if (select) select.value = saved;
                setTheme(saved, false);
            }
        } catch (e) {}
    };

    // Thumbnail click handler
    if (thumbsContainer) {
        thumbsContainer.addEventListener('click', (e) => {
            const thumb = e.target.closest('.thumb');
            if (!thumb) return;
            const theme = thumb.dataset.theme;
            if (theme) {
                if (select) select.value = theme; // keep dropdown in sync
                setTheme(theme, true);
            }
        });
    }

    // Fallback dropdown change handler (still functional)
    if (select) {
        select.addEventListener('change', (e) => {
            setTheme(e.target.value, true);
        });
    }

    // Demo contact form – prevents navigation
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Form submitted – demo only.');
        });
    }

    loadSavedTheme();
});
