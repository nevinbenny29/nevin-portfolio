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


// Apply tilt to existing elements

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


// TODO:
// Replace this with your real WhatsApp number.
// Country code + number.
// Example:
// 91XXXXXXXXXX

const whatsappNumber =
    "91XXXXXXXXXX";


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


        const response =
            await fetch(
                "http://127.0.0.1:8000/api/projects"
            );


        // Check HTTP response

        if (!response.ok) {

            throw new Error(
                `HTTP error: ${response.status}`
            );

        }


        // Convert response to JSON

        const projects =
            await response.json();


        console.log(
            "Projects from backend:",
            projects
        );


        // Clear loading message

        container.innerHTML = "";


        // Check if projects exist

        if (
            !Array.isArray(projects) ||
            projects.length === 0
        ) {

            container.innerHTML =
                "<p>No projects available.</p>";

            return;

        }


        // Create project cards

        projects.forEach(function (project) {

            const card =
                document.createElement("div");


            card.className =
                "project-card";


            // Convert technology array
            // into: Python • AI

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


            // Create card HTML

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

                        <a
                            href="#"
                            class="btn-github"
                            onclick="return false;"
                        >
                            GitHub
                        </a>

                        <a
                            href="#"
                            class="btn-demo"
                            onclick="return false;"
                        >
                            Live Demo
                        </a>

                    </div>

                </div>

            `;


            // Add card to page

            container.appendChild(card);

        });


        // Enable 3D tilt
        // on newly-created cards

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