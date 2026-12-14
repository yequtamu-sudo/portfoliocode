
/* ==========================================
   YAIKOB TAMRAT - PORTFOLIO JAVASCRIPT
========================================== */


/* ==========================================
   1. ROTATING PROFESSION TITLES
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const changingText = document.getElementById("changing-text");

    if (changingText) {

        const professions = [
            "Database Administrator",
            "Website Developer",
            "Application Developer",
            "Software Engineering Student"
        ];

        let professionIndex = 0;
        let characterIndex = 0;
        let isDeleting = false;

        function typeProfession() {

            const currentProfession = professions[professionIndex];

            if (isDeleting) {
                characterIndex--;
            } else {
                characterIndex++;
            }

            changingText.textContent =
                currentProfession.substring(0, characterIndex);

            let typingSpeed = isDeleting ? 45 : 100;

            if (!isDeleting && characterIndex === currentProfession.length) {

                isDeleting = true;
                typingSpeed = 1800;

            } else if (isDeleting && characterIndex === 0) {

                isDeleting = false;

                professionIndex =
                    (professionIndex + 1) % professions.length;

                typingSpeed = 500;
            }

            setTimeout(typeProfession, typingSpeed);
        }

        typeProfession();
    }


    /* ==========================================
       2. ABOUT ME PARAGRAPH ROTATION
    ========================================== */

    const aboutParagraphs = document.querySelectorAll(
        ".about-description"
    );

    if (aboutParagraphs.length > 0) {

        let currentParagraph = 0;

        // Show the first paragraph initially
        aboutParagraphs.forEach((paragraph, index) => {
            paragraph.classList.toggle("active", index === 0);
        });

        // Rotate paragraphs every 5 seconds
        setInterval(function () {

            aboutParagraphs[currentParagraph].classList.remove("active");

            currentParagraph =
                (currentParagraph + 1) % aboutParagraphs.length;

            aboutParagraphs[currentParagraph].classList.add("active");

        }, 5000);
    }


    /* ==========================================
       3. MOBILE NAVIGATION MENU
    ========================================== */

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            navLinks.classList.toggle("active");

            menuToggle.setAttribute(
                "aria-expanded",
                navLinks.classList.contains("active")
            );

            const menuIcon = menuToggle.querySelector("i");

            if (menuIcon) {
                menuIcon.classList.toggle("fa-bars");
                menuIcon.classList.toggle("fa-times");
            }

        });

        // Close menu after clicking a navigation link
        const navigationLinks = navLinks.querySelectorAll("a");

        navigationLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

                const menuIcon = menuToggle.querySelector("i");

                if (menuIcon) {
                    menuIcon.classList.remove("fa-times");
                    menuIcon.classList.add("fa-bars");
                }

            });

        });
    }


    /* ==========================================
       4. SMOOTH SCROLLING
    ========================================== */

    const internalLinks = document.querySelectorAll(
        'a[href^="#"]'
    );

    internalLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const targetElement = document.querySelector(targetId);

            if (targetElement) {

                event.preventDefault();

                targetElement.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        });

    });


    /* ==========================================
       5. AUTOMATIC FOOTER YEAR
    ========================================== */

    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

});
