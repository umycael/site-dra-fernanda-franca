document.addEventListener("DOMContentLoaded", function() {
            
            // 1. ANIMAÇÃO DE ENTRADA
            const heroText = document.getElementById('heroText');
            const heroImg = document.getElementById('heroImg');

            setTimeout(() => {
                heroText.classList.add('visible');
            }, 100);

            setTimeout(() => {
                heroImg.classList.add('visible');
            }, 300);
        });

// ANIMAÇÃO DE SCROLL PARA OS ELEMENTOS
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.2
};

const scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => {
    scrollObserver.observe(el);
});

/* INICIALIZAÇÃO DO SWIPER (RESULTADOS E FEEDBACKS) */
document.addEventListener("DOMContentLoaded", function() {
    const draSwipers = document.querySelectorAll('.dra-swiper');

    draSwipers.forEach((swiperEl) => {
        const outerWrapper = swiperEl.closest('.swiper-outer-wrapper');
        const prevBtn = outerWrapper.querySelector('.dra-arrow-prev');
        const nextBtn = outerWrapper.querySelector('.dra-arrow-next');
        const paginationEl = outerWrapper.querySelector('.dra-pagination');

        if (typeof Swiper !== 'undefined') {
            new Swiper(swiperEl, {
                slidesPerView: 'auto',
                centeredSlides: true,
                loop: true,
                speed: 800,
                grabCursor: true,
                spaceBetween: 10,
                navigation: {
                    prevEl: prevBtn,
                    nextEl: nextBtn,
                },
                pagination: {
                    el: paginationEl,
                    clickable: true,
                },
                breakpoints: {
                    768: {
                        spaceBetween: 10
                    },
                    1024: {
                        spaceBetween: 20
                    }
                }
            });
        }
    });
});

/* SLIDER ANTES/DEPOIS */
document.addEventListener("DOMContentLoaded", function() {
    const swiperWrappers = document.querySelectorAll('.swiper-wrapper');

    swiperWrappers.forEach(wrapper => {
        wrapper.addEventListener('mousedown', handleStart, { passive: false });
        wrapper.addEventListener('touchstart', handleStart, { passive: false });
    });

    let isDragging = false;
    let activeLine = null;
    let container = null;
    let fgWrapper = null;
    let badgeBefore = null;
    let badgeAfter = null;

    function handleStart(e) {
        const line = e.target.closest('.ba-slider-line');
        if (!line) return;

        e.stopPropagation();

        isDragging = true;
        activeLine = line;
        container = line.closest('.ba-container');
        fgWrapper = container.querySelector('.ba-img-fg-wrapper');
        badgeBefore = container.querySelector('.ba-badge-before');
        badgeAfter = container.querySelector('.ba-badge-after');

        document.addEventListener('mousemove', handleMove, { passive: false });
        document.addEventListener('touchmove', handleMove, { passive: false });
        document.addEventListener('mouseup', handleEnd);
        document.addEventListener('touchend', handleEnd);
    }

    function handleMove(e) {
        if (!isDragging) return;
        
        if (e.cancelable) e.preventDefault();

        let clientX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
        let rect = container.getBoundingClientRect();
        let x = clientX - rect.left;

        if (x < 0) x = 0;
        if (x > rect.width) x = rect.width;

        let percentage = (x / rect.width) * 100;

        fgWrapper.style.clipPath = `polygon(0 0, ${percentage}% 0, ${percentage}% 100%, 0 100%)`;
        activeLine.style.left = `${percentage}%`;

        if (percentage < 21) {
            if (badgeBefore) { badgeBefore.style.opacity = "0"; badgeBefore.style.visibility = "hidden"; }
        } else {
            if (badgeBefore) { badgeBefore.style.opacity = "1"; badgeBefore.style.visibility = "visible"; }
        }
        if (percentage > 77) {
            if (badgeAfter) { badgeAfter.style.opacity = "0"; badgeAfter.style.visibility = "hidden"; }
        } else {
            if (badgeAfter) { badgeAfter.style.opacity = "1"; badgeAfter.style.visibility = "visible"; }
        }
    }

    function handleEnd() {
        if (!isDragging) return;
        isDragging = false;
        document.removeEventListener('mousemove', handleMove);
        document.removeEventListener('touchmove', handleMove);
        document.removeEventListener('mouseup', handleEnd);
        document.removeEventListener('touchend', handleEnd);
    }
});

/* BOTÃO VOLTAR AO TOPO */
const backToTopBtn = document.getElementById('backToTop');

if (backToTopBtn) {
    backToTopBtn.addEventListener('click', function(e) {
        e.preventDefault(); // Evita o comportamento padrão do link
        window.scrollTo({
            top: 0,
            behavior: 'smooth' // Faz a tela deslizar macio até lá em cima
        });
    });
}

/* CARROSSEL GOOGLE MAPS */
const slider = document.getElementById('espacoCarousel');
let isDown = false;
let startX;
let initialScrollLeft;
let currentIndex = 0;

if (slider) {
    slider.addEventListener('mousedown', (e) => {
        isDown = true;
        slider.style.cursor = 'grabbing';
        
        slider.style.scrollBehavior = 'auto';
        slider.style.scrollSnapType = 'none'; 
        
        startX = e.pageX;
        initialScrollLeft = slider.scrollLeft;

        const imgWidth = slider.querySelector('img').offsetWidth;
        const gap = parseFloat(getComputedStyle(slider).gap) || 24;
        const itemWidth = imgWidth + gap;
        currentIndex = Math.round(initialScrollLeft / itemWidth);
    });

    slider.addEventListener('mouseleave', () => {
        if (!isDown) return;
        isDown = false;
        slider.style.cursor = 'grab';
        finalizeDrag(0);
    });

    slider.addEventListener('mouseup', (e) => {
        if (!isDown) return;
        isDown = false;
        slider.style.cursor = 'grab';
        
        const walk = e.pageX - startX;
        finalizeDrag(walk);
    });

    slider.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const walk = e.pageX - startX;
        slider.scrollLeft = initialScrollLeft - walk;
    });

    function finalizeDrag(walkDistance) {
        slider.style.scrollBehavior = 'smooth';
        slider.style.scrollSnapType = 'x mandatory';

        const imgWidth = slider.querySelector('img').offsetWidth;
        const gap = parseFloat(getComputedStyle(slider).gap) || 24;
        const itemWidth = imgWidth + gap;

        if (walkDistance < -60) {
            currentIndex++;
        } else if (walkDistance > 60) {
            currentIndex--;
        }

        const maxIndex = slider.querySelectorAll('img').length - 1;
        if (currentIndex < 0) currentIndex = 0;
        if (currentIndex > maxIndex) currentIndex = maxIndex;

        slider.scrollLeft = currentIndex * itemWidth;
    }
}

/* SEÇÃO DO QUIZ */
document.addEventListener("DOMContentLoaded", function() {
    
    const btnOpenQuiz = document.getElementById('btnOpenQuiz');
    const btnCloseQuiz = document.getElementById('btnCloseQuiz');
    const modalOverlay = document.getElementById('quizModalOverlay');
    const quizBody = document.getElementById('quizBody');
    const quizQuestionTitle = document.getElementById('quizQuestionTitle');
    const quizProgressBar = document.getElementById('quizProgressBar');

    if (!btnOpenQuiz || !modalOverlay) return; 

    const questions = [
        {
            title: "O que mais te incomoda hoje ao se olhar no espelho?",
            options: [
                { text: "Sinais de cansaço, rugas e linhas de expressão", score: "face" },
                { text: "Falta de contorno no rosto, lábios finos ou perda de volume", score: "preenchimento" },
                { text: "Vasinhos, manchas ou textura da pele", score: "pele" }
            ]
        },
        {
            title: "Qual é o seu principal objetivo com o procedimento?",
            options: [
                { text: "Prevenir o envelhecimento e recuperar a firmeza natural", score: "face" },
                { text: "Realçar meus traços e desenhar meus contornos", score: "preenchimento" },
                { text: "Renovar minha pele e tratar incômodos no corpo", score: "pele" }
            ]
        }
    ];

    const resultsMap = {
        "face": {
            title: "Rejuvenescimento e Face",
            desc: "Com base nas suas respostas, os protocolos ideais para você focam em devolver a firmeza, suavizar rugas e estimular o colágeno natural da sua pele (como Botox e Bioestimuladores).",
            waLink: "https://wa.me/5581996091170?text=Ol%C3%A1%2C%20respondi%20a%20avalia%C3%A7%C3%A3o%20r%C3%A1pida%20no%20seu%20site%20de%20atendimentos%20e%20meu%20resultado%20foi%20Rejuvenescimento%20e%20Face%21"
        },
        "preenchimento": {
            title: "Contorno e Preenchimento",
            desc: "Notamos que seu desejo é realce e simetria! O caminho ideal para você envolve técnicas de volumização sutil, como Preenchimento Labial ou Fios de PDO, respeitando seus traços.",
            waLink: "https://wa.me/5581996091170?text=Ol%C3%A1%2C%20respondi%20a%20avalia%C3%A7%C3%A3o%20r%C3%A1pida%20no%20seu%20site%20de%20atendimentos%20e%20meu%20resultado%20foi%20Contorno%20e%20Preenchimento%21"
        },
        "pele": {
            title: "Tratamentos Corporais e Pele",
            desc: "Sua necessidade pede cuidados voltados para a saúde e qualidade da pele. Durante a avaliação, indicarei os protocolos mais adequados para o seu caso, podendo incluir tratamentos faciais ou corporais.",
            waLink: "https://wa.me/5581996091170?text=Ol%C3%A1%2C%20respondi%20a%20avalia%C3%A7%C3%A3o%20r%C3%A1pida%20no%20seu%20site%20de%20atendimentos%20e%20meu%20resultado%20foi%20Tratamentos%20Corporais%20e%20Pele%21"
        }
    };

    let currentQuestionIndex = 0;
    let scores = { "face": 0, "preenchimento": 0, "pele": 0 };

    function openQuiz() {
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; 
        resetQuiz();
    }

    function closeQuiz() {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = ''; 
    }

    function renderQuestion() {
        quizBody.innerHTML = ''; 
        
        const q = questions[currentQuestionIndex];
        quizQuestionTitle.innerText = q.title;

        const progress = ((currentQuestionIndex) / questions.length) * 100;
        quizProgressBar.style.width = `${progress}%`;

        q.options.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'quiz-option-btn';
            btn.innerText = opt.text;
            btn.onclick = () => handleAnswer(opt.score);
            quizBody.appendChild(btn);
        });
    }

    function handleAnswer(scoreKey) {
        scores[scoreKey]++;
        currentQuestionIndex++;

        showLoadingState();

        const isFinalStep = currentQuestionIndex === questions.length;
        const delayTime = isFinalStep ? 2000 : 600;

        setTimeout(() => {
            if (!isFinalStep) {
                renderQuestion();
            } else {
                showResult();
            }
        }, delayTime);
    }

    function showLoadingState() {
        quizQuestionTitle.innerText = "Aguarde um momento...";
        
        const isFinalStep = currentQuestionIndex === questions.length;
        const loadingMsg = isFinalStep 
            ? "Analisando seu perfil e buscando o protocolo ideal..." 
            : "Carregando a próxima etapa...";
        
        quizBody.innerHTML = `
            <div class="quiz-loading-container">
                <div class="quiz-spinner"></div>
                <p class="quiz-loading-text">${loadingMsg}</p>
            </div>
        `;
    }

    function showResult() {
        quizProgressBar.style.width = '100%';
        
        const finalScore = Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);
        const resultData = resultsMap[finalScore];

        quizQuestionTitle.innerText = "Sua recomendação está pronta!";
        
        quizBody.innerHTML = `
            <div class="quiz-result-text">
                Recomendamos a categoria:
                <strong>${resultData.title}</strong>
                ${resultData.desc}
            </div>
            
            <a href="${resultData.waLink}" target="_blank" class="cta-button quiz-cta">
                AGENDAR AVALIAÇÃO
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.487-1.761-1.66-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51h-.57c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
            </a>
        `;
    }

    function resetQuiz() {
        currentQuestionIndex = 0;
        scores = { "face": 0, "preenchimento": 0, "pele": 0 };
        renderQuestion();
    }

    btnOpenQuiz.addEventListener('click', openQuiz);
    btnCloseQuiz.addEventListener('click', closeQuiz);
    
    modalOverlay.addEventListener('click', function(e) {
        if (e.target === modalOverlay) closeQuiz();
    });
});

/* MODAIS DOS PROTOCOLOS */
document.addEventListener("DOMContentLoaded", function() {
    
    const protoTriggers = document.querySelectorAll('.proto-trigger-btn');
    const protoModalOverlay = document.getElementById('protoModalOverlay');
    const protoBtnClose = document.getElementById('protoBtnClose');
    const protoBlocks = document.querySelectorAll('.proto-details-block');

    if (!protoModalOverlay) return;

    function openProtoModal(targetId) {
        protoBlocks.forEach(block => block.classList.remove('active'));
        
        const targetBlock = document.getElementById(targetId);
        if (targetBlock) {
            targetBlock.classList.add('active');
        }

        protoModalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeProtoModal() {
        protoModalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    protoTriggers.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            openProtoModal(targetId);
        });
    });

    protoBtnClose.addEventListener('click', closeProtoModal);

    protoModalOverlay.addEventListener('click', function(e) {
        if (e.target === protoModalOverlay) closeProtoModal();
    });
});