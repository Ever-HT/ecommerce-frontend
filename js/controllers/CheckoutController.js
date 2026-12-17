import StorageService from '../services/StorageService.js';
import { validators } from '../utils/validators.js';

export default class CheckoutController {
    constructor(checkoutView) {
        this.view = checkoutView;
        this.cartItems = StorageService.get('evertech_cart') || [];
        
        this.init();
    }

    init() {
        // Control de acceso
        if (this.cartItems.length === 0) {
            alert("Tu carrito está vacío. Serás redirigido a la tienda.");
            window.location.href = 'index.html';
            return;
        }

        // Calcular el total 
        const total = this.cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
        this.view.renderSummary({ items: this.cartItems, total: total });

        // CORRECCIÓN 
        this.view.bindSubmitOrder(this.processPayment.bind(this));
    }

    processPayment(formData, restoreFormBtn) {
        // Validación básica inicial
        if (!formData.firstName || !formData.email) {
            alert("Por favor, completa tus datos personales.");
            restoreFormBtn(); // Restaura el botón "Procesando pago..."
            return;
        }

        // Evaluamos el método 
        if (formData.payment === 'card') {
            
            // Validaciones de tarjeta
            if (!validators.isCardNumber(formData.cardNumber) || !validators.isCVV(formData.cvv)) {
                alert("Por favor, verifica los datos de tu tarjeta (16 dígitos y CVV válido).");
                restoreFormBtn();
                return;
            }

            // Flujo Tarjeta
            this.finalizePurchase(formData.firstName);

        } else if (formData.payment === 'qr') {
            
            // Flujo QR
            const totalMonto = this.cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
            const totalBs = `Bs ${totalMonto.toFixed(2).replace('.', ',')}`;

            this.view.showQRModal(
                totalBs,
                () => { this.finalizePurchase(formData.firstName); }, // Si presiona "Ya realicé el pago"
                () => { restoreFormBtn(); }                           // Si presiona "Cancelar"
            );
        }
    }

    finalizePurchase(nombreCliente) {
        // Simulamos el tiempo de respuesta de una API
        setTimeout(() => {
            StorageService.clear('evertech_cart'); // Vaciamos el carrito
            alert(`¡Transacción exitosa, ${nombreCliente}! Tu pedido ha sido confirmado.`);
            window.location.href = 'index.html';   // Redirección final
        }, 1500);
    }
}