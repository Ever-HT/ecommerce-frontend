export const $ = (selector, context = document) => context.querySelector(selector);
export const $$ = (selector, context = document) => context.querySelectorAll(selector);

/**
 * Creador de elementos 
 * @param {string} tag - La etiqueta 
 * @param {Object} attributes - Objeto con atributos 
 * @param {string|HTMLElement} content - Contenido interno
 * @returns {HTMLElement}
 */
export const createElement = (tag, attributes = {}, content = '') => {
    const element = document.createElement(tag);
    
    // Asignar atributos 
    for (const [key, value] of Object.entries(attributes)) {
        if (key === 'class') {
            element.className = value;
        } else {
            element.setAttribute(key, value);
        }
    }

    // Insertar contenido
    if (typeof content === 'string') {
        element.innerHTML = content; // Si es un string, lo inyecta como HTML
    } else if (content instanceof HTMLElement) {
        element.appendChild(content); // Si es otro elemento, lo anida
    }

    return element;
};

export const escapeHTML = (str) => {
    if (!str) return '';
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
};