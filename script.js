// Espera o conteúdo da página carregar para executar TODOS os scripts
document.addEventListener('DOMContentLoaded', () => {

    /**
     * ATUALIZAÇÃO DINÂMICA DO ANO NO RODAPÉ
     */
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    /**
     * ANIMAÇÕES DE SCROLL PARA OS PAINÉIS
     */
    const contentPanels = document.querySelectorAll('.content-panel');
    const panelObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                panelObserver.unobserve(entry.target); 
            }
        });
    }, { threshold: 0.1 });

    contentPanels.forEach(panel => {
        panelObserver.observe(panel);
    });

    /**
     * ANIMAÇÃO DOS MEDIDORES DE IDIOMAS
     */
    const medidores = document.querySelectorAll('.grafico-circular');
    const languageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const medidor = entry.target;
                const percentualAlvo = parseInt(medidor.dataset.percent, 10);
                const textoPercentual = medidor.querySelector('.percentual');
                
                medidor.style.setProperty('--p', percentualAlvo);

                let valorAtual = 0;
                const animacao = setInterval(() => {
                    if (valorAtual >= percentualAlvo) {
                        clearInterval(animacao);
                        textoPercentual.textContent = `${percentualAlvo}%`;
                        return;
                    }
                    valorAtual++;
                    textoPercentual.textContent = `${valorAtual}%`;
                }, 20);

                observer.unobserve(medidor);
            }
        });
    }, { threshold: 0.5 });

    medidores.forEach(medidor => {
        languageObserver.observe(medidor);
    });

    /**
     * LÓGICA PARA EMBARALHAR OS PROJETOS
     */
    const projectWrapper = document.querySelector('.project-swiper .swiper-wrapper');
    if (projectWrapper) {
        const slides = Array.from(projectWrapper.children);
        for (let i = slides.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [slides[i], slides[j]] = [slides[j], slides[i]];
        }
        slides.forEach(slide => projectWrapper.appendChild(slide));
    }

    /**
     * LÓGICA PARA EMBARALHAR OS LIVROS APENAS NO MOBILE
     */
    if (window.innerWidth < 768) {
        const bookWrapper = document.querySelector('.book-swiper .swiper-wrapper');
        if (bookWrapper) {
            const slides = Array.from(bookWrapper.children);
            for (let i = slides.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [slides[i], slides[j]] = [slides[j], slides[i]];
            }
            slides.forEach(slide => bookWrapper.appendChild(slide));
        }
    }

    /**
     * INICIALIZAÇÃO DO SWIPER.JS PARA PROJETOS
     */
    const projectSwiper = new Swiper('.project-swiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        autoplay: {
          delay: 7000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        },
        pagination: {
          el: '#projetos .swiper-pagination',
          clickable: true,
        },
        breakpoints: {
          768: { slidesPerView: 2, spaceBetween: 30 },
          1024: { slidesPerView: 3, spaceBetween: 30, loop: false }
        }
    });

    /**
     * INICIALIZAÇÃO DO SWIPER.JS PARA LIVROS
     */
    const bookSwiper = new Swiper('.book-swiper', {
        loop: true,
        grabCursor: true,
        pagination: {
          el: '#repertorio .swiper-pagination',
          clickable: true,
        },
        navigation: {
          nextEl: '#repertorio .swiper-button-next',
          prevEl: '#repertorio .swiper-button-prev',
        },
        breakpoints: {
          320: { slidesPerView: 1.3, spaceBetween: 15 },
          500: { slidesPerView: 2, spaceBetween: 20 },
          768: { slidesPerView: 3, spaceBetween: 20, loop: false },
          1024: { slidesPerView: 4, spaceBetween: 25, loop: false }
        }
    });

    /**
     * LÓGICA DOS STORIES DE CARREIRA
     */
    const profilePicWrapper = document.querySelector('.profile-pic-wrapper');
    const storyModal = document.getElementById('story-modal');
    const storyCloseButton = document.querySelector('.story-close-button');
    const storyProgressBarsContainer = document.querySelector('.story-progress-bars');
    const storySlidesContainer = document.querySelector('.story-slides-container');
    const storyNavPrev = document.querySelector('.story-nav-prev');
    const storyNavNext = document.querySelector('.story-nav-next');
    
    // Conteúdo dos seus stories
    const stories = [
        { title: "A Busca por Propósito (2020)", text: "Iniciei minha carreira em ambientes que me mostraram que meu propósito era criar, não apenas executar.", image: "url('img/inicio-carreira.jpeg')" },
        { title: "A Decisão (2022)", text: "A virada de chave: A decisão de largar a escala 6x1 e investir pesado em educação, dando inicio a minha graduação em administração.", image: "url('img/ponto-virada.jpeg')" },
        { title: "O Primeiro Marketing 2023 - 2025", text: "A oportunidade na Alkon era uma página em branco. Como o primeiro profissional de marketing da empresa, pude dar início ao setor.", image: "url('img/mkt-primeiro.jpeg')" },
        { title: "Criando o Caminho", text: "O caminho de hoje está sendo escrito com minhas ações e logo se tornará um novo capitulo na minha jornada.", image: "url('img/criando-caminho.jpeg')" }
    ];

    let currentStoryIndex = 0;
    let storyTimer;

    function showStory(index) {
        if (!stories[index]) return; // Proteção extra

        storySlidesContainer.innerHTML = '';
        storyProgressBarsContainer.innerHTML = '';

        stories.forEach((story, i) => {
            const bar = document.createElement('div');
            bar.classList.add('progress-bar');
            bar.innerHTML = `<div class="progress-bar-fill" id="bar-${i}"></div>`;
            storyProgressBarsContainer.appendChild(bar);
        });

        for (let i = 0; i < index; i++) {
            const barFill = document.querySelector(`#bar-${i}`);
            if (barFill) barFill.style.width = '100%';
        }
        
        const slide = document.createElement('div');
        slide.classList.add('story-slide', 'is-active');
        slide.style.backgroundImage = stories[index].image;
        slide.innerHTML = `<h3>${stories[index].title}</h3><p>${stories[index].text}</p>`;
        storySlidesContainer.appendChild(slide);

        const currentBarFill = document.querySelector(`#bar-${index}`);
        if (currentBarFill) {
            setTimeout(() => {
                currentBarFill.classList.add('is-active');
            }, 10);
        }
        
        clearTimeout(storyTimer);
        storyTimer = setTimeout(nextStory, 9000); // 9 segundos
    }

    function nextStory() {
        if (currentStoryIndex < stories.length - 1) {
            currentStoryIndex++;
            showStory(currentStoryIndex);
        } else {
            closeStoryModal();
        }
    }

    function prevStory() {
        if (currentStoryIndex > 0) {
            currentStoryIndex--;
            showStory(currentStoryIndex);
        }
    }

    function openStoryModal() {
        if (!storyModal) return;
        currentStoryIndex = 0;
        showStory(0);
        storyModal.classList.add('is-active');
    }

    function closeStoryModal() {
        if (!storyModal) return;
        storyModal.classList.remove('is-active');
        clearTimeout(storyTimer);
        const allBarFills = document.querySelectorAll('.progress-bar-fill');
        allBarFills.forEach(bar => {
            bar.classList.remove('is-active');
            bar.style.width = '0%';
        });
    }

    // Event Listeners
    if(profilePicWrapper) profilePicWrapper.addEventListener('click', openStoryModal);
    if(storyCloseButton) storyCloseButton.addEventListener('click', closeStoryModal);
    if(storyModal) {
        storyModal.addEventListener('click', (e) => {
            if (e.target === storyModal) closeStoryModal();
        });
    }
    if(storyNavNext) storyNavNext.addEventListener('click', nextStory);
    if(storyNavPrev) storyNavPrev.addEventListener('click', prevStory);

}); // Fim do document.addEventListener