export const formatCurrency = (value) => {
    return new Intl.NumberFormat('es-BO', {
        style: 'currency',
        currency: 'BOB', // (Bs.)
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(value);
};