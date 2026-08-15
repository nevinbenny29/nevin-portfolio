// =========================
// NAVIGATION ACTIVE EFFECT
// =========================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 200;
        const sectionHeight = section.clientHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach(function (link) {

        link.style.color = "";

        if (
            link.getAttribute("href") ===
            "#" + currentSection
        ) {
            link.style.color = "#00aaff";
        }

    });

});


// =========================
// 3D TILT
// =========================

function enableTilt(elements, maxTiltDeg, liftPx) {

    liftPx = liftPx || 0;

    elements.forEach(function (el) {

        el.addEventListener("mousemove", function (e) {

            const rect = el.getBoundingClientRect();

            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const rotateX =
                ((y - rect.height / 2) /
                (rect.height / 2)) *
                -maxTiltDeg;

            const rotateY =
                ((x - rect.width / 2) /
                (rect.width / 2)) *
                maxTiltDeg;

            el.style.transform =
                `perspective(800px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                translateY(-${liftPx}px)`;

        });

        el.addEventListener("mouseleave", function () {

            el.style.transform = "";

        });

    });

}


// =========================
// APPLY TILT TO EXISTING ELEMENTS
// =========================

enableTilt(
    document.querySelectorAll(".skill-card"),
    10,
    5
);

enableTilt(
    document.querySelectorAll(".hero-photo"),
    6,
    0
);


// =========================
// CONTACT FORM → WHATSAPP
// =========================

const contactForm =
    document.querySelector("#contact-form");


// Replace with your real WhatsApp number.
// Country code + number.

const whatsappNumber =
    "919496905884";


if (contactForm) {

    contactForm.addEventListener(
        "submit",
        function (e) {

            e.preventDefault();

            const name =
                document.querySelector(
                    "#contact-name"
                ).value;

            const message =
                document.querySelector(
                    "#contact-message"
                ).value;

            const text =
                `Hi, I'm ${name}. ${message}`;

            const whatsappURL =
                `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

            window.open(
                whatsappURL,
                "_blank"
            );

        }
    );

}


// =========================
// LOAD PROJECTS FROM BACKEND
// =========================

async function loadProjects() {

    const container =
        document.querySelector(
            "#projects-container"
        );

    if (!container) {

        console.error(
            "Projects container not found."
        );

        return;

    }

    try {

        console.log(
            "Connecting to backend..."
        );


        // =========================
        // CONNECT TO LIVE FASTAPI
        // =========================

        const response =
            await fetch(
                "https://nevin-portfolio-pyh6.onrender.com/api/projects"
            );


        // =========================
        // CHECK RESPONSE
        // =========================

        if (!response.ok) {

            throw new Error(
                `HTTP error: ${response.status}`
            );

        }


        // =========================
        // CONVERT RESPONSE TO JSON
        // =========================

        const projects =
            await response.json();


        console.log(
            "Projects from backend:",
            projects
        );


        // =========================
        // CLEAR LOADING MESSAGE
        // =========================

        container.innerHTML = "";


        // =========================
        // CHECK PROJECTS
        // =========================

        if (
            !Array.isArray(projects) ||
            projects.length === 0
        ) {

            container.innerHTML =
                "<p>No projects available.</p>";

            return;

        }


        // =========================
        // CREATE PROJECT CARDS
        // =========================

        projects.forEach(function (project) {

            const card =
                document.createElement("div");


            card.className =
                "project-card";


            // =========================
            // TECHNOLOGIES
            // =========================

            let technologies = "";

            if (
                Array.isArray(
                    project.technology
                )
            ) {

                technologies =
                    project.technology.join(
                        " • "
                    );

            }


            // =========================
            // PROJECT CARD HTML
            // =========================

            card.innerHTML = `

                <div class="project-image">
                    Project Image
                </div>

                <div class="project-info">

                    <h3>
                        ${project.name}
                    </h3>

                    <p class="project-desc">
                        ${project.description}
                    </p>

                    <p class="project-tech">
                        ${technologies}
                    </p>

                    <div class="project-buttons">


                        ${
                            project.github
                                ? `
                                    <a
                                        href="${project.github}"
                                        class="btn-github"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        GitHub
                                    </a>
                                `
                                : ""
                        }


                        ${
                            project.demo
                                ? `
                                    <a
                                        href="${project.demo}"
                                        class="btn-demo"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        Live Demo
                                    </a>
                                `
                                : ""
                        }


                    </div>

                </div>

            `;


            // =========================
            // ADD CARD TO PAGE
            // =========================

            container.appendChild(card);

        });


        // =========================
        // ENABLE 3D TILT
        // =========================

        enableTilt(
            document.querySelectorAll(
                ".project-card"
            ),
            8,
            8
        );


        console.log(
            "Projects successfully displayed."
        );

    }


    // =========================
    // ERROR HANDLING
    // =========================

    catch (error) {

        console.error(
            "Could not connect to backend:",
            error
        );


        container.innerHTML = `

            <p>
                Could not load projects.
                Make sure the backend is running.
            </p>

        `;

    }

}


// =========================
// START PROJECT LOADING
// =========================

console.log(
    "Welcome to Nevin's Portfolio 🚀"
);


loadProjects();