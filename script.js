/* ==========================================
   Balik Kampung Checklist - App Logic
   ========================================== */

(function () {
    'use strict';

    // ── Storage key ──
    const STORAGE_KEY = 'balik-kampung-checklist';

    // ── DOM elements ──
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    const progressPercent = document.getElementById('progressPercent');
    const searchInput = document.getElementById('searchInput');
    const searchClear = document.getElementById('searchClear');
    const checkAllBtn = document.getElementById('checkAll');
    const uncheckAllBtn = document.getElementById('uncheckAll');
    const resetBtn = document.getElementById('resetBtn');
    const checklistMain = document.getElementById('checklistMain');

    // ── All checkboxes ──
    const allCheckboxes = Array.from(checklistMain.querySelectorAll('input[type="checkbox"]'));

    // ── Load saved state ──
    function loadState() {
        try {
            const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
            if (saved && typeof saved === 'object') {
                allCheckboxes.forEach(cb => {
                    if (cb.dataset.key in saved) {
                        cb.checked = saved[cb.dataset.key];
                    }
                });
            }
        } catch (e) {
            // If storage is corrupted, start fresh
        }
    }

    // ── Save state ──
    function saveState() {
        const state = {};
        allCheckboxes.forEach(cb => {
            state[cb.dataset.key] = cb.checked;
        });
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }

    // ── Update overall progress ──
    function updateProgress() {
        const total = allCheckboxes.length;
        const checked = allCheckboxes.filter(cb => cb.checked).length;
        const percent = total === 0 ? 0 : Math.round((checked / total) * 100);

        progressFill.style.width = percent + '%';
        progressText.textContent = `${checked} / ${total} siap`;
        progressPercent.textContent = percent + '%';

        // Celebration when all done
        if (checked === total && total > 0) {
            celebrate();
        }
    }

    // ── Update category progress ──
    function updateCategoryProgress(categoryEl) {
        const catName = categoryEl.dataset.category;
        const items = categoryEl.querySelectorAll('input[type="checkbox"]');
        const checked = Array.from(items).filter(cb => cb.checked).length;
        const total = items.length;
        const progressEl = document.getElementById(`progress-${catName}`);
        if (progressEl) {
            progressEl.textContent = `${checked}/${total}`;
            progressEl.classList.toggle('complete', checked === total && total > 0);
        }
    }

    // ── Update all category progresses ──
    function updateAllCategoryProgress() {
        document.querySelectorAll('.category').forEach(updateCategoryProgress);
    }

    // ── Checkbox change handler ──
    function onCheckboxChange() {
        saveState();
        updateProgress();
        const category = this.closest('.category');
        if (category) updateCategoryProgress(category);
    }

    allCheckboxes.forEach(cb => {
        cb.addEventListener('change', onCheckboxChange);
    });

    // ── Category toggle (collapse/expand) ──
    document.querySelectorAll('.category-header').forEach(header => {
        header.addEventListener('click', () => {
            const category = header.closest('.category');
            category.classList.toggle('collapsed');
        });
    });

    // ── Search / Filter ──
    searchInput.addEventListener('input', () => {
        const query = searchInput.value.toLowerCase().trim();
        searchClear.classList.toggle('visible', query.length > 0);

        document.querySelectorAll('.category').forEach(cat => {
            const items = cat.querySelectorAll('.checklist-item');
            let hasVisible = false;

            items.forEach(item => {
                const text = item.querySelector('.item-text').textContent.toLowerCase();
                const match = !query || text.includes(query);
                item.classList.toggle('hidden', !match);
                if (match) hasVisible = true;
            });

            cat.classList.toggle('hidden-by-search', !hasVisible);
            // Auto expand categories with search results
            if (hasVisible && query) {
                cat.classList.remove('collapsed');
            }
        });
    });

    searchClear.addEventListener('click', () => {
        searchInput.value = '';
        searchInput.dispatchEvent(new Event('input'));
        searchInput.focus();
    });

    // ── Global controls ──
    checkAllBtn.addEventListener('click', () => {
        allCheckboxes.forEach(cb => { cb.checked = true; });
        saveState();
        updateProgress();
        updateAllCategoryProgress();
        showToast('✅ Semua barang ditandakan!');
    });

    uncheckAllBtn.addEventListener('click', () => {
        allCheckboxes.forEach(cb => { cb.checked = false; });
        saveState();
        updateProgress();
        updateAllCategoryProgress();
        showToast('❌ Semua tanda dibuang');
    });

    resetBtn.addEventListener('click', () => {
        if (confirm('Reset semua barang? Semua tanda akan dibuang.')) {
            allCheckboxes.forEach(cb => { cb.checked = false; });
            localStorage.removeItem(STORAGE_KEY);
            updateProgress();
            updateAllCategoryProgress();
            showToast('🔄 Senarai telah direset');
        }
    });

    // ── Toast notification ──
    let toastTimeout;
    function showToast(message) {
        let toast = document.querySelector('.toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.className = 'toast';
            document.body.appendChild(toast);
        }
        toast.textContent = message;
        clearTimeout(toastTimeout);

        // Force reflow for re-animation
        toast.classList.remove('show');
        requestAnimationFrame(() => {
            toast.classList.add('show');
            toastTimeout = setTimeout(() => {
                toast.classList.remove('show');
            }, 2500);
        });
    }

    // ── Celebration (confetti) ──
    function celebrate() {
        showToast('🎉 Tahniah! Semua barang sudah siap!');

        const overlay = document.createElement('div');
        overlay.className = 'confetti-overlay';
        document.body.appendChild(overlay);

        const colors = ['#f59e0b', '#10b981', '#8b5cf6', '#f43f5e', '#fbbf24', '#06b6d4'];
        const shapes = ['■', '●', '▲', '★', '♦'];

        for (let i = 0; i < 60; i++) {
            const piece = document.createElement('div');
            piece.className = 'confetti-piece';
            piece.textContent = shapes[Math.floor(Math.random() * shapes.length)];
            piece.style.left = Math.random() * 100 + '%';
            piece.style.color = colors[Math.floor(Math.random() * colors.length)];
            piece.style.fontSize = (Math.random() * 12 + 8) + 'px';
            piece.style.animationDelay = Math.random() * 1.5 + 's';
            piece.style.animationDuration = (Math.random() * 2 + 2) + 's';
            overlay.appendChild(piece);
        }

        setTimeout(() => overlay.remove(), 5000);
    }

    // ── Initialize ──
    loadState();
    updateProgress();
    updateAllCategoryProgress();

})();
