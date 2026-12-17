export const validators = {
    // Solo letras y espacios, mínimo 2 caracteres
    isText: (value) => /^[a-zA-ZÀ-ÿ\s]{2,50}$/.test(value.trim()),
    
    // Formato correo electrónico
    isEmail: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()),
    
    isCardNumber: (value) => /^\d{16}$/.test(value.replace(/\s/g, '')),
    
    // Formato MM/AA 
    isExpDate: (value) => /^(0[1-9]|1[0-2])\/\d{2}$/.test(value.trim()),
    
    // código de seguridad
    isCVV: (value) => /^\d{3,4}$/.test(value.trim())
};