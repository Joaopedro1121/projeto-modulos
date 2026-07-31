// Selecionar todos os botões arrastáveis
const draggableButtons = document.querySelectorAll('.draggable-btn');

draggableButtons.forEach(button => {
    // Evento quando começa a arrastar
    button.addEventListener('dragstart', function(e) {
        this.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/html', this.innerHTML);
    });

    // Evento quando termina de arrastar
    button.addEventListener('dragend', function(e) {
        this.classList.remove('dragging');
    });

    // Permitir soltar o elemento
    button.addEventListener('dragover', function(e) {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
    });

    // Evento quando o elemento é solto
    button.addEventListener('drop', function(e) {
        e.preventDefault();
        const draggedButton = document.querySelector('.dragging');
        
        if (draggedButton && draggedButton !== this) {
            // Trocar posição dos botões
            const tempHTML = this.innerHTML;
            this.innerHTML = draggedButton.innerHTML;
            draggedButton.innerHTML = tempHTML;
            
            // Efeito visual de sucesso
            this.style.animation = 'none';
            setTimeout(() => {
                this.style.animation = 'pulse 0.5s ease-out';
            }, 10);
        }
    });
});

// Adicionar suporte a toque para dispositivos móveis
let touchStartX = 0;
let touchStartY = 0;
let draggedElement = null;

draggableButtons.forEach(button => {
    button.addEventListener('touchstart', function(e) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        draggedElement = this;
        this.classList.add('dragging');
        this.style.position = 'fixed';
        this.style.zIndex = '1000';
    });

    button.addEventListener('touchmove', function(e) {
        if (draggedElement) {
            e.preventDefault();
            const touchX = e.touches[0].clientX;
            const touchY = e.touches[0].clientY;
            
            draggedElement.style.left = touchX - draggedElement.offsetWidth / 2 + 'px';
            draggedElement.style.top = touchY - draggedElement.offsetHeight / 2 + 'px';
        }
    });

    button.addEventListener('touchend', function(e) {
        if (draggedElement) {
            draggedElement.classList.remove('dragging');
            draggedElement.style.position = 'static';
            draggedElement.style.left = 'auto';
            draggedElement.style.top = 'auto';
            draggedElement = null;
        }
    });
});

// Adicionar animação pulso para feedback visual
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.05);
        }
    }
`;
document.head.appendChild(style);

// Funcionalidade de clique nos botões para scroll suave
draggableButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        // Não ativar se foi um drag
        if (this.classList.contains('dragging')) {
            return;
        }

        const text = this.textContent.toLowerCase();
        let targetId = '';

        if (text.includes('o que é')) {
            targetId = 'what-is-ai';
        } else if (text.includes('machine')) {
            targetId = 'machine-learning';
        } else if (text.includes('deep')) {
            targetId = 'deep-learning';
        } else if (text.includes('aplicações')) {
            targetId = 'applications';
        } else if (text.includes('futuro')) {
            targetId = 'future';
        }

        if (targetId) {
            const target = document.getElementById(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
                // Destaque visual na seção
                target.style.animation = 'highlight 1s ease-out';
            }
        }
    });
});

// Adicionar animação de destaque
const highlightStyle = document.createElement('style');
highlightStyle.textContent = `
    @keyframes highlight {
        0% {
            background-color: #fff3cd;
            transform: scale(1.02);
        }
        50% {
            background-color: #fff3cd;
        }
        100% {
            background-color: white;
            transform: scale(1);
        }
    }
`;
document.head.appendChild(highlightStyle);

// Efeito de paralaxe ao scroll
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.icon-large');
    
    parallaxElements.forEach(element => {
        element.style.transform = `translateY(${scrolled * 0.3}px)`;
    });
});

// Log para confirmar que o script está funcionando
console.log('✓ Script de arrastar botões carregado com sucesso!');
console.log('💡 Dica: Você pode arrastar os botões para reorganizá-los ou clicar para ir para a seção correspondente!');