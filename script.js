/* ==========================================
   MENU MOBILE
========================================== */

const menuToggle = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector(".mobile-nav");


if (menuToggle && mobileNav) {

    menuToggle.addEventListener("click", () => {

        const isOpen =
            mobileNav.classList.toggle("active");

        menuToggle.setAttribute(
            "aria-expanded",
            isOpen
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen
                ? "Fechar menu"
                : "Abrir menu"
        );

    });


    const mobileLinks =
        mobileNav.querySelectorAll("a");


    mobileLinks.forEach(link => {

        link.addEventListener("click", () => {

            mobileNav.classList.remove("active");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            menuToggle.setAttribute(
                "aria-label",
                "Abrir menu"
            );

        });

    });

}


/* ==========================================
   MODAL DOS VEÍCULOS
========================================== */

const modal =
    document.getElementById("vehicleModal");

const modalTitle =
    document.getElementById("modal-title");

const vehicleButtons =
    document.querySelectorAll(".vehicle-button");

const closeModalElements =
    document.querySelectorAll("[data-close-modal]");


function openVehicleModal(carName) {

    if (!modal || !modalTitle) {
        return;
    }

    modalTitle.textContent =
        carName;

    modal.classList.add("active");

    modal.setAttribute(
        "aria-hidden",
        "false"
    );

    document.body.style.overflow =
        "hidden";

}


function closeVehicleModal() {

    if (!modal) {
        return;
    }

    modal.classList.remove("active");

    modal.setAttribute(
        "aria-hidden",
        "true"
    );

    document.body.style.overflow =
        "";

}


vehicleButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            const carName =
                button.dataset.car;

            openVehicleModal(carName);

        }
    );

});


closeModalElements.forEach(element => {

    element.addEventListener(
        "click",
        closeVehicleModal
    );

});


/* ==========================================
   TECLA ESC
========================================== */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape" &&
            modal?.classList.contains("active")
        ) {

            closeVehicleModal();

        }

    }
);


/* ==========================================
   ANIMAÇÃO AO ENTRAR NA TELA
========================================== */

const animatedElements =
    document.querySelectorAll(
        ".vehicle-card, .detail-item, .stat-item, .about-box"
    );


const observer =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "show-element"
                    );

                    observer.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.15
        }
    );


animatedElements.forEach(element => {

    element.classList.add(
        "animated-element"
    );

    observer.observe(element);

});


/* ==========================================
   SCROLL SUAVE
========================================== */

document.querySelectorAll(
    'a[href^="#"]'
).forEach(anchor => {

    anchor.addEventListener(
        "click",
        function(event) {

            const targetId =
                this.getAttribute("href");

            const target =
                document.querySelector(targetId);

            if (!target) {
                return;
            }

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }
    );

});


/* ==========================================
   FEEDBACK VISUAL
========================================== */

window.addEventListener(
    "load",
    () => {

        document.body.classList.add(
            "page-loaded"
        );

    }
);