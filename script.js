// Аккордеон для FAQ
document.addEventListener('DOMContentLoaded', function() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-item__question');
        
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('faq-item--active');
            
            // Закрываем все элементы
            faqItems.forEach(faqItem => {
                faqItem.classList.remove('faq-item--active');
            });
            
            // Открываем текущий, если он был закрыт
            if (!isActive) {
                item.classList.add('faq-item--active');
            }
        });
    });

    // Модальное окно
    const modal = document.querySelector('.modal');
    const modalOpenButtons = document.querySelectorAll('.js-modal-open');
    const modalCloseButton = document.querySelector('.modal__close');
    const modalOverlay = document.querySelector('.modal__overlay');
    const modalContent = document.querySelector('.modal__content');

    // Открытие модального окна
    modalOpenButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            modal.classList.add('modal--active');
            document.body.style.overflow = 'hidden'; // Блокируем скролл страницы
        });
    });

    // Закрытие модального окна
    function closeModal() {
        modal.classList.remove('modal--active');
        document.body.style.overflow = ''; // Восстанавливаем скролл
        
        // Сбрасываем transform для корректного открытия в следующий раз
        if (modalContent) {
            modalContent.style.transform = '';
            modalContent.style.transition = '';
        }
    }

    if (modalCloseButton) {
        modalCloseButton.addEventListener('click', closeModal);
    }

    if (modalOverlay) {
        modalOverlay.addEventListener('click', closeModal);
    }

    // Закрытие по Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('modal--active')) {
            closeModal();
        }
    });

    // Закрытие модального окна свайпом вниз (мобильная версия)
    let touchStartY = 0;
    let touchCurrentY = 0;
    let isSwiping = false;
    const swipeThreshold = 100; // Минимальное расстояние свайпа для закрытия

    function handleTouchStart(e) {
        if (!modal.classList.contains('modal--active')) return;
        
        // Проверяем, что это мобильное устройство (touch событие)
        if (e.touches && e.touches.length > 0) {
            touchStartY = e.touches[0].clientY;
            isSwiping = true;
            modalContent.style.transition = 'none'; // Отключаем transition для плавного следования за пальцем
        }
    }

    function handleTouchMove(e) {
        if (!isSwiping || !modal.classList.contains('modal--active')) return;
        
        if (e.touches && e.touches.length > 0) {
            touchCurrentY = e.touches[0].clientY;
            const deltaY = touchCurrentY - touchStartY;
            
            // Разрешаем свайп только вниз (положительное значение)
            if (deltaY > 0) {
                e.preventDefault(); // Предотвращаем скролл страницы
                modalContent.style.transform = `translateY(${deltaY}px)`;
            }
        }
    }

    function handleTouchEnd(e) {
        if (!isSwiping || !modal.classList.contains('modal--active')) return;
        
        const deltaY = touchCurrentY - touchStartY;
        modalContent.style.transition = ''; // Восстанавливаем transition
        
        // Если свайп вниз превышает порог, закрываем модальное окно
        if (deltaY > swipeThreshold) {
            closeModal();
        } else {
            // Иначе возвращаем модальное окно в исходное положение
            modalContent.style.transform = '';
        }
        
        // Сбрасываем состояние
        isSwiping = false;
        touchStartY = 0;
        touchCurrentY = 0;
    }

    // Добавляем обработчики событий для свайпа
    if (modalContent) {
        modalContent.addEventListener('touchstart', handleTouchStart, { passive: false });
        modalContent.addEventListener('touchmove', handleTouchMove, { passive: false });
        modalContent.addEventListener('touchend', handleTouchEnd, { passive: false });
    }
});
