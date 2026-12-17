export default class FilterView {
    constructor() {
        this.searchInput = document.getElementById('search-input');
        this.sortSelect = document.getElementById('sort-select');
        this.categoryBtns = document.querySelectorAll('.category-btn');
        this.btnClear = document.getElementById('btn-clear-filters');
        this.currentCategory = 'all';
    }

    bindFilters(handler) {
        // Función que recolecta los valores 
        const triggerFilter = () => {
            const term = this.searchInput ? this.searchInput.value : '';
            const sort = this.sortSelect ? this.sortSelect.value : 'default';
            handler(term, sort, this.currentCategory);
        };

        if (this.searchInput) {
            this.searchInput.addEventListener('input', triggerFilter);
        }
        
        if (this.sortSelect) {
            this.sortSelect.addEventListener('change', triggerFilter);
        }

        if (this.categoryBtns && this.categoryBtns.length > 0) {
            this.categoryBtns.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    this.categoryBtns.forEach(b => b.classList.remove('active'));
                    e.target.classList.add('active');
                    this.currentCategory = e.target.dataset.category || 'all';
                    triggerFilter();
                });
            });
        }

        if (this.btnClear) {
            this.btnClear.addEventListener('click', () => {
                if(this.searchInput) this.searchInput.value = '';
                if(this.sortSelect) this.sortSelect.value = 'default';
                this.currentCategory = 'all';
                this.categoryBtns.forEach(b => b.classList.remove('active'));
                if(this.categoryBtns[0]) this.categoryBtns[0].classList.add('active');
                triggerFilter();
            });
        }
    }
}