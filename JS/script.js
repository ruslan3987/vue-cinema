document.addEventListener('DOMContentLoaded', () => {
    // 1. Плавная прокрутка по пунктам меню (Films, Serials, Cartoons, Collections)
    const navLinks = document.querySelectorAll('header nav ul li a');
    const sectionMap = {
        'films': document.querySelector('.film'),
        'serials': document.querySelector('.Series'),
        'cartoons': document.querySelector('.fon-img'),
        'collections': document.querySelector('.collections')
    };

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const text = link.textContent.trim().toLowerCase();
            if (sectionMap[text]) {
                e.preventDefault();
                sectionMap[text].scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // 2. Автоматически добавляем строку поиска в блок .film
    const filmContainer = document.querySelector('.film .container');
    const filmTitle = filmContainer.querySelector('.title');
    const headerRow = document.createElement('div');
    headerRow.className = 'films-header';

    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.className = 'film-search';
    searchInput.placeholder = 'Search film...';

    filmTitle.parentNode.insertBefore(headerRow, filmTitle);
    headerRow.appendChild(filmTitle);
    headerRow.appendChild(searchInput);

    const filmCards = document.querySelectorAll('.film-block .box');
    searchInput.addEventListener('input', () => {
        const query = searchInput.value.toLowerCase().trim();
        filmCards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const desc = card.querySelector('p').textContent.toLowerCase();
            card.style.display = (title.includes(query) || desc.includes(query)) ? 'block' : 'none';
        });
    });

    // 3. Автоматически создаём модальное окно видеоплеера в конце <body>
    const modal = document.createElement('div');
    modal.className = 'video-modal';
    modal.innerHTML = 
        <div class="video-modal-content">
            <div class="video-modal-header">
                <h3 id="modal-title">Trailer</h3>
                <button class="close-modal">✕ Close</button>
            </div>
            <video id="modal-player" controls></video>
        </div>
    ;
    document.body.appendChild(modal);

    const modalTitle = modal.querySelector('#modal-title');
    const modalPlayer = modal.querySelector('#modal-player');
    const closeModalBtn = modal.querySelector('.close-modal');

    function openVideo(title, src) {
        modalTitle.textContent = title;
        modalPlayer.src = src;
        modal.classList.add('active');
        modalPlayer.play();
    }

    function closeVideo() {
        modal.classList.remove('active');
        modalPlayer.pause();
        modalPlayer.currentTime = 0;
    }

    closeModalBtn.addEventListener('click', closeVideo);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeVideo(); });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) closeVideo();
    });

    // Перехватываем клики по всем ссылкам, ведущим на .mp4, и по кнопке в Series
    document.querySelectorAll('a[href$=".mp4"]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const cardTitle = link.querySelector('h3') || link.querySelector('p');
            const title = cardTitle ? cardTitle.textContent.trim() : 'Doctor Strange Trailer';
            openVideo(title, link.getAttribute('href'));
        });
    });

    const seriesWatchBtn = document.querySelector('.Series_box1 button');
    if (seriesWatchBtn) {
        seriesWatchBtn.addEventListener('click', () => {
            const currentSeries = document.querySelector('.Series_box1 h1').textContent;
            openVideo(currentSeries, 'VID/Доктор Стрэндж.mp4');
        });
    }

    // 4. Интерактивный выбор сериала по карточкам .div1 - .div5
    const seriesData = {
        'Wanda Vision': {
            img: 'img/series_2.jpg',
            desc: 'Living idealized suburban lives, super-powered beings Wanda and Vision begin to suspect that everything is not as it seems.'
        },
        'The Flash': {
            img: 'img/series_3.jpg',
            desc: 'After being struck by lightning, Barry Allen wakes up from his coma to discover he has been given the power of super speed.'
        },
        'The Great': {
            img: 'img/series_4.jpg',
            desc: 'A royal woman living in rural Russia during the 18th century is forced to choose between her own personal happiness and the future of Russia.'
        },
        'GOTHAM': {
            img: 'img/series_5.jpg',
            desc: 'The story behind Detective James Gordon rise to prominence in Gotham City in the years before Batman arrival.'
        },
        'The Witcher': {
            img: 'img/series_6.jpg',
            desc: 'Geralt of Rivia, a solitary monster hunter, struggles to find his place in a world where people often prove more wicked than beasts.'
        }
    };

    const seriesBanner = document.querySelector('.Series_box1');
    const seriesMainTitle = seriesBanner.querySelector('h1');
    const seriesMainDesc = seriesBanner.querySelector('p');

    document.querySelectorAll('.parent > div').forEach(card => {
        card.addEventListener('click', (e) => {
            e.preventDefault();
            const title = card.querySelector('h1').textContent.trim();
            const info = seriesData[title];

            if (info) {
                seriesMainTitle.textContent = title;
                seriesMainDesc.textContent = info.desc;
                seriesBanner.style.background = `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url(${info.img}) no-repeat center/cover`;
                seriesBanner.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        });
    });
});