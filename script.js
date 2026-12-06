document.addEventListener('DOMContentLoaded', () => {
    // Получаем текущее имя файла из адресной строки (например, "index.html" или "projects.html")
    const path = window.location.pathname;
    const page = path.split("/").pop();

    // Получаем элементы меню
    const navHome = document.getElementById('nav-home');
    const navProjects = document.getElementById('nav-projects');

    // Логика: если мы на index.html или корне сайта
    if (page === 'index.html' || page === '' || page === '/') {
        // Проверяем, есть ли хэш #projects в ссылке (чтобы подсветить "Проекты", если мы проскроллили)
        if (window.location.hash === '#projects') {
            navProjects.classList.add('active');
        } else {
            navHome.classList.add('active');
        }
    } 
    // Если мы на странице projects.html
    else if (page === 'projects.html') {
        navProjects.classList.add('active');
    }

    // Бонус: при клике на "Проекты" в меню на главной странице, 
    // мы скроллим к блоку и меняем активную вкладку.
    navProjects.addEventListener('click', (e) => {
        if (page === 'index.html' || page === '') {
            // Убираем активный класс у Главной
            navHome.classList.remove('active');
            // Добавляем активный класс Проектам
            navProjects.classList.add('active');
        }
    });



// --- КОПИРОВАНИЕ ПОЧТЫ ---
const emailLink = document.getElementById('copy-email');

if (emailLink) {
    emailLink.addEventListener('click', (e) => {
        e.preventDefault(); // Отменяем переход по ссылке

        const email = emailLink.getAttribute('data-email'); 

        // Копируем в буфер обмена
        navigator.clipboard.writeText(email).then(() => {
            // Показываем только всплывающее уведомление, текст плашки не трогаем
            showToast('Адрес почты скопирован!');
        }).catch(err => {
            console.error('Ошибка копирования: ', err);
            alert('Не удалось скопировать. Попробуйте вручную.');
        });
    });
}

// Функция для показа всплывающего сообщения (Toast)
function showToast(message) {
    const toast = document.createElement('div');
    toast.textContent = message;
    
    // Стилизуем его (можно вынести в CSS)
    toast.style.position = 'fixed';
    toast.style.bottom = '30px';
    toast.style.left = '50%';
    toast.style.transform = 'translateX(-50%)';
    toast.style.backgroundColor = 'rgba(226, 215, 203, 0.9)'; 
    toast.style.color = '#4C4E65'; 
    toast.style.padding = '12px 24px';
    toast.style.borderRadius = '30px';
    toast.style.fontFamily = 'Unbounded, sans-serif';
    toast.style.fontSize = '14px';
    toast.style.zIndex = '1000';
    toast.style.boxShadow = '0 4px 10px rgba(0,0,0,0.2)';
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s ease';
    
    document.body.appendChild(toast);
    
    // Плавно показываем
    setTimeout(() => {
        toast.style.opacity = '1';
    }, 10);
    
    // Убираем через 2.5 секунды
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 2500);
}

// Функция для показа всплывающего сообщения (Toast)
function showToast(message) {
    // Создаем элемент
    const toast = document.createElement('div');
    toast.textContent = message;
    
    // Стилизуем его через JS (или можно вынести в CSS)
    toast.style.position = 'fixed';
    toast.style.bottom = '30px';
    toast.style.left = '50%';
    toast.style.transform = 'translateX(-50%)';
    toast.style.backgroundColor = 'rgba(226, 215, 203, 0.9)'; // Цвет --color-light
    toast.style.color = '#4C4E65'; // Цвет --color-dark
    toast.style.padding = '12px 24px';
    toast.style.borderRadius = '30px';
    toast.style.fontFamily = 'Unbounded, sans-serif';
    toast.style.fontSize = '14px';
    toast.style.zIndex = '1000';
    toast.style.boxShadow = '0 4px 10px rgba(0,0,0,0.2)';
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s ease';
    
    document.body.appendChild(toast);
    
    // Плавно показываем
    setTimeout(() => {
        toast.style.opacity = '1';
    }, 10);
    
    // Убираем через 2.5 секунды
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 2500);
}



});



// --- КАРУСЕЛЬ ---
const grid = document.getElementById('projectsGrid');
const leftArrow = document.querySelector('.arrow-left');
const rightArrow = document.querySelector('.arrow-right');

if (grid && leftArrow && rightArrow) {
    const cards = grid.querySelectorAll('.project-card');
    const totalCards = cards.length; // Всего карточек (включая дубли) = 4
    const realCardsCount = 2; // Сколько уникальных карточек (без дублей)
    
    let currentIndex = 0; 

    // Функция для сдвига
    function updateCarousel(animate = true) {
        const cardWidth = cards[0].offsetWidth;
        const gap = 20; 
        const offset = -(cardWidth + gap) * currentIndex;
        
        if (animate) {
            grid.style.transition = 'transform 0.5s ease';
        } else {
            grid.style.transition = 'none'; // Отключаем анимацию для мгновенного прыжка
        }
        
        grid.style.transform = `translateX(${offset}px)`;
    }

    // Клик вправо
    rightArrow.addEventListener('click', () => {
        currentIndex++;
        updateCarousel(); // Анимированно сдвигаем
        
        // Если мы дошли до дубля (индекс 2 и больше), 
        // ждем окончания анимации и мгновенно возвращаемся в начало
        if (currentIndex >= realCardsCount) {
            setTimeout(() => {
                currentIndex = 0; // Сбрасываем индекс
                updateCarousel(false); // Мгновенный прыжок без анимации
            }, 500); // 500мс = время анимации
        }
    });

    // Клик влево
    leftArrow.addEventListener('click', () => {
        if (currentIndex === 0) {
            // Если мы в начале и кликаем влево, 
            // сначала мгновенно перескакиваем в конец (к дублям),
            // чтобы анимация сдвига была красивой
            grid.style.transition = 'none';
            currentIndex = realCardsCount; // Ставим индекс на первый дубль
            updateCarousel(false);
            
            // И теперь плавно двигаемся влево
            setTimeout(() => {
                currentIndex--;
                updateCarousel(true);
            }, 50);
        } else {
            currentIndex--;
            updateCarousel(true);
        }
    });
}