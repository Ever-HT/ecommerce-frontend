import { formatCurrency } from '../utils/formatCurrency.js';

export default class CheckoutView {
    constructor() {
        // Elementos del DOM
        this.form = document.getElementById('checkout-form');
        this.itemsContainer = document.getElementById('checkout-items');
        this.subtotalElement = document.getElementById('summary-subtotal');
        this.totalElement = document.getElementById('summary-total');
        this.paymentRadios = document.getElementsByName('payment');
        this.cardDetails = document.getElementById('card-details');
        this.btnPay = document.getElementById('btn-pay');
        
        this.bindInternalEvents();
    }

    // Eventos visuales
    bindInternalEvents() {
        // Alternar Tarjeta y QR
        this.paymentRadios.forEach(radio => {
            radio.addEventListener('change', (e) => {
                if (e.target.value === 'qr') {
                    this.cardDetails.classList.add('hidden');
                } else {
                    this.cardDetails.classList.remove('hidden');
                }
            });
        });

        // Autocompletar 
        const expDateInput = document.getElementById('expDate');
        if (expDateInput) {
            expDateInput.addEventListener('input', (e) => {
                let val = e.target.value.replace(/\D/g, '');
                if (val.length > 2) {
                    val = val.substring(0, 2) + '/' + val.substring(2, 4);
                }
                e.target.value = val;
            });
        }
    }

    renderSummary(cartItems) {
        let total = 0;
        
        this.itemsContainer.innerHTML = cartItems.map(item => {
            const finalPrice = item.discount > 0 ? item.price - (item.price * (item.discount / 100)) : item.price;
            total += finalPrice * item.quantity;
            
            return `
                <div class="checkout-item" style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                    <span class="checkout-item-title">${item.name} <span style="color: var(--text-muted);">x${item.quantity}</span></span>
                    <span>${formatCurrency(finalPrice * item.quantity)}</span>
                </div>
            `;
        }).join('');

        this.subtotalElement.textContent = formatCurrency(total);
        this.totalElement.textContent = formatCurrency(total);
    }

    bindSubmit(handler) {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = {
                firstName: document.getElementById('firstName').value,
                lastName: document.getElementById('lastName').value,
                email: document.getElementById('email').value,
                paymentMethod: document.querySelector('input[name="payment"]:checked').value,
                cardNumber: document.getElementById('cardNumber').value,
                expDate: document.getElementById('expDate').value,
                cvv: document.getElementById('cvv').value
            };
            
            handler(formData);
        });
    }

    showError(inputId, message) {
        const input = document.getElementById(inputId);
        input.classList.add('invalid');
        input.nextElementSibling.textContent = message;
    }

    clearErrors() {
        const inputs = this.form.querySelectorAll('input, select');
        inputs.forEach(input => {
            input.classList.remove('invalid');
            if (input.nextElementSibling && input.nextElementSibling.classList.contains('error-msg')) {
                input.nextElementSibling.textContent = '';
            }
        });
    }

    setLoadingState(isLoading) {
        if (isLoading) {
            this.btnPay.textContent = 'Procesando pago...';
            this.btnPay.disabled = true;
        } else {
            this.btnPay.textContent = 'Pagar y Confirmar Pedido';
            this.btnPay.disabled = false;
        }
    }
}