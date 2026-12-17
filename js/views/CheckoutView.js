import { formatCurrency } from '../utils/formatCurrency.js';

export default class CheckoutView {
    constructor() {
        this.form = document.getElementById('checkout-form');
        this.itemsContainer = document.getElementById('checkout-items');
        this.subtotalElement = document.getElementById('summary-subtotal');
        this.totalElement = document.getElementById('summary-total');
        
        // Elementos para método de pago
        this.paymentRadios = document.querySelectorAll('input[name="payment"]');
        this.cardDetails = document.getElementById('card-details');
        
        this.initPaymentToggle();
    }

    // Oculta o muestra los campos de tarjetas
    initPaymentToggle() {
        if (!this.paymentRadios || !this.cardDetails) return;
        
        this.paymentRadios.forEach(radio => {
            radio.addEventListener('change', (e) => {
                if (e.target.value === 'qr') {
                    this.cardDetails.style.display = 'none';
                    this.cardDetails.querySelectorAll('input').forEach(input => input.required = false);
                } else {
                    this.cardDetails.style.display = 'block';
                }
            });
        });
    }

    bindSubmitOrder(handler) {
        if (!this.form) return;
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const btnSubmit = document.getElementById('btn-pay');
            const originalText = btnSubmit.textContent;
            btnSubmit.textContent = "Procesando pago...";
            btnSubmit.disabled = true;
            
            const formData = new FormData(this.form);
            const customerData = Object.fromEntries(formData.entries());
            
            handler(customerData, () => {
                btnSubmit.textContent = originalText;
                btnSubmit.disabled = false;
            });
        });
    }

    renderSummary(cartState) {
        if (!this.itemsContainer) return;
        if (cartState.items.length === 0) {
            this.itemsContainer.innerHTML = '<p>No hay productos en el carrito.</p>';
            return;
        }

        this.itemsContainer.innerHTML = cartState.items.map(item => `
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.8rem; font-size: 0.95rem; border-bottom: 1px dashed #eee; padding-bottom: 0.5rem;">
                <span style="color: var(--text-main);">${item.name} <strong style="color: var(--text-muted);">x${item.quantity}</strong></span>
                <span style="font-weight: 600;">${formatCurrency(item.price * item.quantity)}</span>
            </div>
        `).join('');

        const formattedTotal = formatCurrency(cartState.total);
        if (this.subtotalElement) this.subtotalElement.textContent = formattedTotal;
        if (this.totalElement) this.totalElement.textContent = formattedTotal;
    }

    showQRModal(totalFormatted, onConfirm, onCancel) {
        const qrModal = document.getElementById('qr-modal');
        const qrTotal = document.getElementById('qr-total-monto');
        const btnConfirmQr = document.getElementById('btn-confirm-qr');
        const btnCancelQr = document.getElementById('btn-cancel-qr');

        if (qrTotal) qrTotal.textContent = totalFormatted;
        if (qrModal) qrModal.classList.remove('hidden');

        btnConfirmQr.onclick = () => {
            qrModal.classList.add('hidden');
            onConfirm(); 
        };

        btnCancelQr.onclick = () => {
            qrModal.classList.add('hidden');
            onCancel(); 
        };
    }
}