export default class ToastView {
    constructor(pubSub) {
        this.pubSub = pubSub;
        this.container = document.getElementById('toast-container');

        this.pubSub.subscribe('TOAST_SUCCESS', (message) => this.render(message, 'success'));
        this.pubSub.subscribe('TOAST_ERROR', (message) => this.render(message, 'error'));
        this.pubSub.subscribe('TOAST_WARNING', (message) => this.render(message, 'warning'));
    }

    render(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        toast.textContent = message;

        this.container.appendChild(toast);

        requestAnimationFrame(() => {
            toast.classList.add('show');
        });

        // Limpieza
        setTimeout(() => {
            toast.classList.remove('show');
            toast.addEventListener('transitionend', () => {
                toast.remove();
            });
        }, 3000);
    }
}