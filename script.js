
const CONFIG = {
    // Mensajes principales
    greeting: "Mi Pecas Hermosa",
    sender: "Tengo algo importante que decirte...",
    mainMessage: "Desde que llegaste a mi vida, todo en mí cambió. Me hiciste una persona mejor, alguien que siente y demuestra con el alma. Hay algo en ti que me fascina, una luz tan tuya que me recuerda por qué admiro todo lo que eres… sobre todo esos ojos que me detienen el tiempo. Todo de ti me inspira, me envuelve, y sin querer, me tienes completamente rendido..",
    mainQuestion: "¿Quieres ser mi San Valentin?",
    
    // Mensajes de éxito (aparecen cuando dice Sí)
    successMessages: [
        "¡Eres la persona más hermosa del mundo! ¡Te amo! 💕💕💕",
        "¡Esto es el mejor día de mi vida! 😭💕",
        "Te prometo hacerte feliz todos los días 💑",
        "¡Finalmente somos oficialmente novios! 💍",
        "Te amo más de lo que las palabras pueden expresar 💕"
    ],
    
    // Mensajes de persuasión (aparecen cuando intenta poner No)
    persuasionMessages: [
        "Vamos, tú me amas 💕",
        "No seas tímida, ya sabes que es sí 😊",
        "Presiona el botón grande que crece cada vez más 😄",
        "Me encanta tu sentido del humor, pero responde en serio 💕",
        "El botón Sí está cada vez más grande para ti 😉",
        "No te hagas la difícil, sabes que es que sí 😘",
        "Este botón está inflándose de puro amor 💗",
        "Ya pasó por 3 versiones más grandes, dale chance al Sí 💕",
        "Cada intento de No hace que el Sí sea aún más grande 😆",
        "¿De verdad crees que puedes decirme que no? 💕"
    ]
};

// Elementos del DOM
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const responseText = document.getElementById('responseText');
const persuasionBox = document.getElementById('persuasionBox');
const persuasionText = document.getElementById('persuasionText');
const confettiContainer = document.getElementById('confetti-container');

// Variables de estado
let noClickCount = 0;
let alreadySaidYes = false;

// ============================================
// INICIALIZACIÓN
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Actualizar textos desde CONFIG
    updatePageTexts();
});

/**
 * Actualiza todos los textos de la página desde la configuración
 */
function updatePageTexts() {
    document.querySelector('.greeting').innerHTML = 
        `<span class="heart-emoji">💕</span> ${CONFIG.greeting} <span class="heart-emoji">💕</span>`;
    
    document.querySelector('.sender').textContent = CONFIG.sender;
    document.querySelector('.question-text').textContent = CONFIG.mainMessage;
    document.querySelector('.big-question').textContent = CONFIG.mainQuestion;
}

// ============================================
// EVENTOS DE BOTONES
// ============================================

/**
 * Evento del botón "Sí"
 */
yesBtn.addEventListener('click', function() {
    if (!alreadySaidYes) {
        handleYesClick();
    }
});

/**
 * Evento del botón "No"
 */
noBtn.addEventListener('click', function() {
    handleNoClick();
});

// ============================================
// LÓGICA DEL BOTÓN SÍ
// ============================================

function handleYesClick() {
    alreadySaidYes = true;
    
    // Desactivar botones
    yesBtn.style.pointerEvents = 'none';
    noBtn.style.pointerEvents = 'none';
    
    // Animar botón Sí
    yesBtn.classList.add('active');
    
    // Mostrar mensaje de éxito
    const successMessage = CONFIG.successMessages[
        Math.floor(Math.random() * CONFIG.successMessages.length)
    ];
    
    responseText.textContent = successMessage;
    responseText.classList.add('success');
    
    // Ocultar secciones innecesarias
    persuasionBox.style.display = 'none';
    noBtn.style.display = 'none';
    
    // Crear confeti
    createConfetti();
    
    // Cambiar texto del botón Sí
    setTimeout(() => {
        yesBtn.querySelector('.btn-text').textContent = '¡Te amo! 💕';
        yesBtn.style.animation = 'heartBeat 0.6s ease-out';
    }, 500);
}

// ============================================
// LÓGICA DEL BOTÓN NO
// ============================================

function handleNoClick() {
    noClickCount++;
    
    // Mostrar caja de persuasión
    persuasionBox.style.display = 'block';
    const randomPersuasion = CONFIG.persuasionMessages[
        Math.floor(Math.random() * CONFIG.persuasionMessages.length)
    ];
    persuasionText.textContent = randomPersuasion;
    
    // Animar botón No
    noBtn.classList.add('shaking');
    setTimeout(() => noBtn.classList.remove('shaking'), 400);
    
    // Crecer el botón Sí según intento
    growYesButton();
}

/**
 * Hace crecer el botón Sí cada vez que intenta poner No
 */
function growYesButton() {
    yesBtn.classList.remove('growing', 'super-growing', 'mega-growing');
    
    if (noClickCount === 1) {
        // Primera vez - crece un poco
        yesBtn.classList.add('growing');
        noBtn.classList.add('shaking');
    } 
    else if (noClickCount === 2) {
        // Segunda vez - crece más
        yesBtn.classList.add('super-growing');
    } 
    else if (noClickCount === 3) {
        // Tercera vez - crece MUCHO
        yesBtn.classList.add('mega-growing');
    } 
    else if (noClickCount >= 4) {
        // Cuarta vez en adelante - mega crecimiento y empezar a bailar
        yesBtn.classList.add('mega-growing');
        yesBtn.classList.add('dancing');
        
        // El botón No intenta escapar
        if (noClickCount === 5) {
            noBtn.classList.add('running');
            setTimeout(() => {
                noBtn.style.display = 'none';
                responseText.textContent = '¿Ves? ¡No hay botón No! 😄';
            }, 500);
        }
    }
    
    // Remover animación de crecimiento después
    setTimeout(() => {
        if (noClickCount < 4) {
            yesBtn.classList.remove('growing', 'super-growing', 'mega-growing');
        }
    }, 500);
}

// ============================================
// CONFETI
// ============================================

/**
 * Crea animación de confeti
 */
function createConfetti() {
    const confettiCount = 50;
    const colors = ['pink', 'red', 'white'];
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti', colors[Math.floor(Math.random() * colors.length)]);
        
        const startX = Math.random() * window.innerWidth;
        const startY = Math.random() * 50 - 50;
        const delay = Math.random() * 0.3;
        
        confetti.style.left = startX + 'px';
        confetti.style.top = startY + 'px';
        confetti.style.animationDelay = delay + 's';
        
        confettiContainer.appendChild(confetti);
        
        // Remover confeti después de la animación
        setTimeout(() => confetti.remove(), 3000 + (delay * 1000));
    }
}

// ============================================
// SONIDO (Opcional - descomenta para agregar)
// ============================================

/**
 * Reproduce un sonido de éxito (si quieres agregar uno)
 * Necesitarías una URL de audio
 */
function playSuccessSound() {
    // Comentado - descomentar si quieres agregar sonido
    // const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
    // audio.play();
}

// ============================================
// TECLAS DE ATAJO
// ============================================

document.addEventListener('keydown', function(e) {
    // S para Sí
    if (e.key.toLowerCase() === 's' && !alreadySaidYes) {
        yesBtn.click();
    }
    // N para No
    if (e.key.toLowerCase() === 'n' && !alreadySaidYes) {
        noBtn.click();
    }
});

// ============================================
// EFECTOS ADICIONALES
// ============================================

/**
 * Efecto al pasar el mouse sobre el botón Sí
 */
yesBtn.addEventListener('mouseenter', function() {
    if (!alreadySaidYes && noClickCount >= 3) {
        this.style.textShadow = '0 0 10px rgba(255, 20, 147, 0.8)';
    }
});

yesBtn.addEventListener('mouseleave', function() {
    this.style.textShadow = 'none';
});

/**
 * Animar el texto del botón cuando crece mucho
 */
function animateButtonText() {
    if (noClickCount >= 3) {
        const text = yesBtn.querySelector('.btn-text');
        text.style.animation = 'heartBeat 0.8s ease-in-out';
    }
}
