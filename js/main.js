/* PROCESS STEPS */

const processSteps = [
    {
        "number": "01",
        "label": "Первый этап",
        "title": "Знакомство и проект",
        "description": "Обсуждаем будущий дом, участок, ваши пожелания и бюджет. Подбираем подходящий проект или адаптируем решение под вашу семью.",
        "feature": "До начала строительства вы понимаете, каким будет будущий дом.",
        "image": "images/process/process-1.jpg"
    },
    {
        "number": "02",
        "label": "Второй этап",
        "title": "Смета и договор",
        "description": "Формируем понятную смету, согласовываем комплектацию дома, сроки и этапы работ. Все ключевые условия фиксируются до начала строительства.",
        "feature": "Стоимость и объём работ заранее закреплены в договоре.",
        "image": "images/process/process-2.jpg"
    },
    {
        "number": "03",
        "label": "Третий этап",
        "title": "Начинаем строительство",
        "description": "Бригада выходит на объект и последовательно выполняет строительные работы — от основания и каркаса до кровли и закрытия контура.",
        "feature": "Работы идут по согласованному проекту и последовательности этапов.",
        "image": "images/process/process-3.jpg"
    },
    {
        "number": "04",
        "label": "Четвёртый этап",
        "title": "Контролируем каждый этап",
        "description": "Вы можете следить за ходом строительства и видеть, как меняется объект. По ключевым этапам предоставляем фотографии с площадки.",
        "feature": "Вы остаётесь в курсе происходящего, даже если не можете приехать на объект.",
        "image": "images/process/process-4.jpg"
    },
    {
        "number": "05",
        "label": "Финальный этап",
        "title": "Передаём готовый дом",
        "description": "Завершаем работы, проверяем результат и передаём вам готовый дом — пространство, в котором уже можно начинать новую главу.",
        "feature": "Финальный результат соответствует согласованному проекту и комплектации.",
        "image": "images/process/process-5.jpg"
    }
];

const stepButtons = document.querySelectorAll(".process-step");
const processImage = document.getElementById("processImage");
const processCurrent = document.getElementById("processCurrent");
const processNumber = document.getElementById("processNumber");
const processLabel = document.getElementById("processLabel");
const processTitle = document.getElementById("processTitle");
const processDescription = document.getElementById("processDescription");
const processFeature = document.getElementById("processFeature");

function changeProcessStep(index) {
    const step = processSteps[index];

    processImage.style.opacity = "0";

    setTimeout(() => {
        processImage.src = step.image;
        processImage.alt = step.title;
        processImage.style.opacity = "1";
    }, 180);

    processCurrent.textContent = step.number;
    processNumber.textContent = step.number;
    processLabel.textContent = step.label;
    processTitle.textContent = step.title;
    processDescription.textContent = step.description;
    processFeature.textContent = step.feature;

    stepButtons.forEach(button =>
        button.classList.remove("process-step--active")
    );

    stepButtons[index].classList.add("process-step--active");
}

stepButtons.forEach(button =>
    button.addEventListener("click", () =>
        changeProcessStep(Number(button.dataset.step))
    )
);


/* PROJECT PHOTO LIGHTBOX */

const lightbox = document.getElementById("lightbox");
const lightboxImage = lightbox.querySelector(".lightbox__image");

let lightboxTrigger = null;

document.querySelectorAll("[data-lightbox]").forEach(button => {
    button.addEventListener("click", () => {
        const image = button.querySelector("img");

        lightboxTrigger = button;

        lightboxImage.src = image.currentSrc || image.src;
        lightboxImage.alt = image.alt;

        lightbox.showModal();

        document.body.classList.add("lightbox-open");
    });
});

lightbox.querySelector(".lightbox__close").addEventListener("click", () => {
    lightbox.close();
});

lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
        lightbox.close();
    }
});

lightbox.addEventListener("close", () => {
    document.body.classList.remove("lightbox-open");

    lightboxImage.removeAttribute("src");

    lightboxTrigger?.focus({
        preventScroll: true
    });

    lightboxTrigger = null;
});


/* PROJECT AREA FILTER */

document.querySelectorAll("[data-area-filter]").forEach(button => {
    button.addEventListener("click", () => {
        const filter = button.dataset.areaFilter;

        document.querySelectorAll("[data-area-filter]").forEach(item => {
            item.classList.toggle(
                "project-filter--active",
                item === button
            );

            item.setAttribute(
                "aria-pressed",
                String(item === button)
            );
        });

        document.querySelectorAll("#projects .project-card").forEach(card => {
            const area = Number(card.dataset.area);

            card.hidden = !(
                filter === "all" ||
                (filter === "small" && area < 100) ||
                (filter === "medium" && area >= 100 && area < 140) ||
                (filter === "large" && area >= 140)
            );
        });
    });
});


// ========================================
// WORKS AND REVIEWS GALLERIES
// ========================================

function initGallery(id, getPageSize) {

    const gallery = document.getElementById(id);

    if (!gallery) return;

    const cards = Array.from(gallery.children);

    const prev = document.querySelector(
        `[data-prev="${id}"]`
    );

    const next = document.querySelector(
        `[data-next="${id}"]`
    );

    const counter = document.querySelector(
        `[data-count="${id}"]`
    );

    let page = 0;


    function render() {

        const size = getPageSize();

        const pages = Math.ceil(cards.length / size);

        page = Math.max(
            0,
            Math.min(page, pages - 1)
        );


        cards.forEach((card, i) => {

            card.hidden =
                i < page * size ||
                i >= (page + 1) * size;

        });


        counter.textContent = `${page + 1} / ${pages}`;

        prev.disabled = page === 0;

        next.disabled = page === pages - 1;

    }


    prev.addEventListener('click', () => {

        page--;

        render();

    });


    next.addEventListener('click', () => {

        page++;

        render();

    });


    window.addEventListener('resize', render);

    render();

}


// ========================================
// WORKS GALLERY
// ========================================

initGallery('work-gallery', () => 1);


// ========================================
// REVIEWS GALLERY
// ========================================

initGallery('review-gallery', () => {

    if (window.innerWidth <= 600) return 1;

    if (window.innerWidth <= 900) return 2;

    return 3;

});


// ========================================
// CONTACT FORM
// ========================================

const requestForm = document.querySelector(
    '.contact-form'
);

requestForm?.addEventListener('submit', event => {

    event.preventDefault();

    requestForm.querySelector(
        '.form-status'
    ).textContent =
        'Отправка заявок пока недоступна. Свяжитесь с нами по телефону или в мессенджере.';

});


/* PROJECT IMAGE CAROUSEL */
(() => {
 const dialog = document.getElementById('lightbox');
 const modalImage = dialog.querySelector('.lightbox__image');
 const prev = dialog.querySelector('.lightbox-nav--prev');
 const next = dialog.querySelector('.lightbox-nav--next');
 let active = null;
 document.querySelectorAll('.project-carousel').forEach(gallery => {
  const trigger = gallery.querySelector('.project-card__image');
  const img = trigger.querySelector('img');
  const counter = gallery.querySelector('.project-carousel__count');
  const slides = [{src:trigger.dataset.house,alt:trigger.dataset.houseAlt}, {src:trigger.dataset.plan,alt:trigger.dataset.planAlt}, ...JSON.parse(trigger.dataset.extra || '[]').map((src,i)=>({src,alt:trigger.dataset.houseAlt+' — ракурс '+(i+2)}))];
  let current=0;
  function show(index){
   current=(index+slides.length)%slides.length;
   img.src=slides[current].src; img.alt=slides[current].alt;
   trigger.classList.toggle('is-plan',current===1);
   counter.textContent=`${current+1} / ${slides.length}`;
   if(dialog.open && active===gallery){modalImage.src=img.src;modalImage.alt=img.alt;}
  }
  gallery.changeSlide=direction=>show(current+direction);
  gallery.querySelector('.project-carousel__prev').addEventListener('click',()=>show(current-1));
  gallery.querySelector('.project-carousel__next').addEventListener('click',()=>show(current+1));
  trigger.addEventListener('click',()=>{
   active=gallery; modalImage.src=slides[current].src; modalImage.alt=slides[current].alt;
   prev.hidden=next.hidden=false;
   if(!dialog.open) dialog.showModal();
  });
 });
 prev.addEventListener('click',()=>active?.changeSlide(-1));
 next.addEventListener('click',()=>active?.changeSlide(1));
 document.addEventListener('keydown',e=>{if(!dialog.open||!active)return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();active.changeSlide(e.key==='ArrowLeft'?-1:1);}});
 dialog.addEventListener('close',()=>{active=null;prev.hidden=next.hidden=true;});
})();


/* PROJECT REQUEST FORM */

(() => {
    const dialog = document.getElementById('project-request');
    const form = document.getElementById('project-request-form');
    const title = document.getElementById('request-title');
    const project = document.getElementById('request-project');
    const status = form.querySelector('.request-status');

    const headings = {
        price: 'Рассчитать стоимость дома',
        mortgage: 'Рассчитать ипотеку',
        custom: 'Расчёт по вашему проекту'
    };

    let opener;

    document.querySelectorAll('[data-request]').forEach(button => {
        button.addEventListener('click', event => {
            event.preventDefault();

            opener = button;

            const type = button.dataset.request;

            const name = button
                .closest('.project-card')
                .querySelector('h3')
                .textContent.trim();

            form.reset();
            status.textContent = '';

            title.textContent = headings[type];

            project.textContent = (
                type === 'custom'
                    ? 'Проект для ориентира: '
                    : 'Выбранный проект: '
            ) + name;

            form.elements.request_type.value = type;
            form.elements.project.value = name;

            dialog.showModal();

            document.body.classList.add('request-open');
        });
    });

    dialog.querySelector('.request-close')
        .addEventListener('click', () => dialog.close());

    dialog.addEventListener('click', event => {
        if (event.target !== dialog) return;

        const r = dialog.getBoundingClientRect();

        if (
            event.clientX < r.left ||
            event.clientX > r.right ||
            event.clientY < r.top ||
            event.clientY > r.bottom
        ) {
            dialog.close();
        }
    });

    dialog.addEventListener('close', () => {
        document.body.classList.remove('request-open');

        opener?.focus({
            preventScroll: true
        });

        form.reset();
        status.textContent = '';
    });

    form.elements.phone.addEventListener('input', () => {
        form.elements.phone.setCustomValidity('');
    });

    form.addEventListener('submit', event => {
        event.preventDefault();

        const phone = form.elements.phone;
        const digits = phone.value.replace(/\D/g, '');

        if (digits.length < 10 || digits.length > 15) {
            phone.setCustomValidity(
                'Введите корректный номер телефона.'
            );

            phone.reportValidity();
            return;
        }

        status.textContent =
            'Демонстрационный режим: данные не отправлены. Отправка будет доступна после подключения CRM.';
    });
})();
