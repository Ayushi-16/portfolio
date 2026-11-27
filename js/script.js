// =========================================================
// AYUSHI GARACHH — PORTFOLIO JAVASCRIPT
// =========================================================

document.addEventListener("DOMContentLoaded", () => {


    /* =====================================================
       01. MOBILE NAVIGATION
    ====================================================== */

    const navbar = document.querySelector(".navbar");
    const navMenu = document.querySelector(".nav-menu");

    if (navbar && navMenu) {

        const menuButton = document.createElement("button");
        menuButton.type = "button";

        menuButton.classList.add("mobile-menu-button");

        menuButton.setAttribute(
            "aria-label",
            "Open navigation"
        );

        menuButton.setAttribute(
            "aria-expanded",
            "false"
        );

        menuButton.innerHTML = `
            <span></span>
            <span></span>
            <span></span>
        `;

        navbar
            .querySelector(".nav-container")
            .appendChild(menuButton);


        menuButton.addEventListener("click", () => {

            const isOpen =
                navbar.classList.toggle("menu-open");

            menuButton.setAttribute(
                "aria-expanded",
                isOpen
                    ? "true"
                    : "false"
            );

        });


        navMenu.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navbar.classList.remove(
                    "menu-open"
                );

                menuButton.setAttribute(
                    "aria-expanded",
                    "false"
                );

            });

        });

    }

    /* =====================================================
       03. ACTIVE NAVIGATION
    ====================================================== */

    const sections =
        document.querySelectorAll(
            "section[id]"
        );

    const navigationLinks =
        document.querySelectorAll(
            ".nav-menu a"
        );


    function updateActiveNavigation() {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 180;

            const sectionBottom =
                sectionTop +
                section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionBottom
            ) {

                currentSection =
                    section.id;

            }

        });


        navigationLinks.forEach(link => {

            link.classList.remove(
                "active"
            );

            if (
                link.getAttribute("href") ===
                `#${currentSection}`
            ) {

                link.classList.add(
                    "active"
                );

            }

        });

    }


    window.addEventListener(
        "scroll",
        updateActiveNavigation,
        {
            passive: true
        }
    );

    updateActiveNavigation();

    /* =========================================================
        04. SCROLL-BASED PROJECT SWITCHING
    ========================================================= */

    const featuredProjects =
        document.querySelectorAll(
            ".featured-project"
        );

    const projectInfoItems =
        document.querySelectorAll(
            ".project-info-item"
        );


    function activateProject(projectId) {

        /*
        * Update left-side project
        */

        featuredProjects.forEach(project => {

            project.classList.toggle(
                "active",
                project.dataset.project === projectId
            );

        });


        /*
        * Update right-side information
        */

        projectInfoItems.forEach(info => {

            info.classList.toggle(
                "active",
                info.dataset.projectInfo === projectId
            );

        });

    }


    /* ---------------------------------------------------------
    Intersection Observer
    --------------------------------------------------------- */

    const projectObserver =
        new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        const projectId =
                            entry.target.dataset.project;

                        activateProject(
                            projectId
                        );

                    }

                });

            },

            {
                /*
                * The project becomes active
                * around the middle of the screen.
                */

                root: null,

                rootMargin:
                    "-40% 0px -40% 0px",

                threshold: 0
            }

        );


    featuredProjects.forEach(project => {

        projectObserver.observe(
            project
        );

    });
        
    /* =====================================================
    06. SMOOTH INTERNAL LINKS
    ====================================================== */

    document
        .querySelectorAll(
            'a[href^="#"]'
        )
        .forEach(link => {

            link.addEventListener(
                "click",
                event => {

                    const targetId =
                        link.getAttribute(
                            "href"
                        );

                    if (
                        !targetId ||
                        targetId === "#"
                    ) {
                        return;
                    }


                    const target =
                        document.querySelector(
                            targetId
                        );

                    if (!target) {
                        return;
                    }


                    event.preventDefault();

                    target.scrollIntoView({
                        behavior:
                            "smooth",
                        block:
                            "start"
                    });

                }
            );

    });

    /* =====================================================
       07. FOOTER YEAR
    ====================================================== */

    const footerText =
        document.querySelector(
            ".footer p"
        );


    if (footerText) {

        footerText.textContent =
            `© ${new Date().getFullYear()} Ayushi Garachh`;

    }


    /* =====================================================
       08. ESCAPE KEY
    ====================================================== */

    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape"
            ) {

                navbar?.classList.remove(
                    "menu-open"
                );

                document
                    .querySelector(
                        ".mobile-menu-button"
                    )
                    ?.setAttribute(
                        "aria-expanded",
                        "false"
                    );

            }

        }
    );

});
