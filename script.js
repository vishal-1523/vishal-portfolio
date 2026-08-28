/* ===============================
   MOBILE MENU
================================ */

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {

    navMenu.classList.toggle("show");

});


/* Close mobile menu after clicking */

document.querySelectorAll("#navMenu a").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("show");

    });

});


/* ===============================
   ACTIVE NAVIGATION
================================ */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });


    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


/* ===============================
   SCROLL REVEAL ANIMATION
================================ */

const revealElements = document.querySelectorAll(
    ".section, .skill-box, .project-card, .education-card, .contact-card"
);

const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    },
    {
        threshold: 0.15
    }
);


revealElements.forEach(element => {

    element.classList.add("reveal");

    observer.observe(element);

});

/* =========================================================
   VISHAL PORTFOLIO
   CERTIFICATES SYSTEM
========================================================= */


/* =========================================================
   CERTIFICATE DATA
========================================================= */

const certificateData = {

    technical: [

        {
            image: "images/certificates/certificate-09.jpg",
            title: "AIRIOX 2026",
            organization: "Paper Presentation — Nanomaterials",
            experience:
                "This presentation gave me an opportunity to explore a technical topic, organize my ideas and improve my technical communication and presentation skills."
        },

        {
            image: "images/certificates/certificate-10.jpg",
            title: "Build Python Web Apps",
            organization: "Django & Flask",
            experience:
                "This learning experience strengthened my understanding of Python-based web development and introduced me to frameworks used for building web applications."
        },

        {
            image: "images/certificates/certificate-11.jpg",
            title: "TENET 2K25",
            organization: "Technical Paper Presentation / Poster Making",
            experience:
                "Participating in this technical event helped me present ideas confidently and improve my ability to communicate technical concepts."
        },

        {
            image: "images/certificates/certificate-12.jpg",
            title: "IEEE SPAC '25",
            organization: "Technical Paper Presentation",
            experience:
                "This experience helped me develop technical presentation skills and gave me an opportunity to share ideas in a professional technical environment."
        },

        {
            image: "images/certificates/certificate-13.jpg",
            title: "AIROX 2026",
            organization: "Technical Symposium Participation",
            experience:
                "Taking part in a technical symposium exposed me to new ideas, technical activities and learning opportunities beyond regular classroom education."
        },

        {
            image: "images/certificates/certificate-16.jpg",
            title: "Generative AI",
            organization: "Certificate of Completion",
            experience:
                "This certification helped me explore Generative AI concepts and understand how modern AI technologies are becoming part of today's software development landscape."
        },

        {
            image: "images/certificates/certificate-17.jpg",
            title: "TechVerse 2026",
            organization: "National Level Hackathon",
            experience:
                "Participating in a hackathon gave me an opportunity to think about real-world problems, collaborate, build solutions and experience a competitive development environment."
        }

    ],


    sports: [

        {
            image: "images/certificates/certificate-01.jpg",
            title: "Table Tennis",
            organization: "Education District Competition — Winner",
            experience:
                "This achievement represents my competitive experience in table tennis and helped me develop discipline, focus and consistency."
        },

        {
            image: "images/certificates/certificate-02.jpg",
            title: "Table Tennis",
            organization: "Zone Level Games & Sports — Winner",
            experience:
                "Competing at the zone level strengthened my confidence, concentration and ability to perform under competitive pressure."
        },

        {
            image: "images/certificates/certificate-03.jpg",
            title: "Table Tennis",
            organization: "Zone Level Games & Sports — Winner",
            experience:
                "This sporting experience taught me the importance of practice, consistency and maintaining focus while competing."
        },

        {
            image: "images/certificates/certificate-04.jpg",
            title: "Table Tennis",
            organization: "Zone Level Games & Sports — Winner",
            experience:
                "Participating in competitive table tennis helped me build discipline and develop a strong competitive mindset."
        },

        {
            image: "images/certificates/certificate-05.jpg",
            title: "Elite Dance",
            organization: "PRISM 2.0 — 2nd Prize",
            experience:
                "Taking part in a competitive cultural event helped me improve confidence, creativity, coordination and stage performance."
        },

        {
            image: "images/certificates/certificate-06.jpg",
            title: "Kongu Alumni Trophy 2025",
            organization: "Football — Runner",
            experience:
                "Football taught me teamwork, communication and coordination while working with others toward a common goal."
        },

        {
            image: "images/certificates/certificate-08.jpg",
            title: "Annual Sports Meet",
            organization: "Football — Winner",
            experience:
                "This achievement reflects my participation in sports and helped me develop discipline, teamwork and a positive competitive mindset."
        },

        {
            image: "images/certificates/certificate-15.jpg",
            title: "Table Tennis",
            organization: "Revenue District Competition — 2nd Place",
            experience:
                "Achieving a district-level position strengthened my confidence and taught me the importance of consistent preparation and performance."
        }

    ],


    other: [

        {
            image: "images/certificates/certificate-07.jpg",
            title: "Blood Donation",
            organization: "Certificate of Appreciation",
            experience:
                "This experience gave me an opportunity to contribute to a community initiative and understand the value of helping others."
        },

        {
            image: "images/certificates/certificate-14.jpg",
            title: "My Bharat",
            organization: "Certificate of Recognition",
            experience:
                "Being part of this initiative gave me exposure to activities beyond academics and encouraged me to participate in meaningful community experiences."
        }

    ]

};


/* =========================================================
   ELEMENTS
========================================================= */

const certificateGrid =
    document.getElementById("certificateGrid");

const certificateTabs =
    document.querySelectorAll(".vx-cert-tab");

const certificateModal =
    document.getElementById("certificateModal");

const certificateModalImage =
    document.getElementById("certificateModalImage");

const certificateClose =
    document.getElementById("certificateClose");


/* =========================================================
   LOAD CERTIFICATES
========================================================= */

function loadCertificates(category) {

    if (!certificateGrid) {
        return;
    }

    const certificates =
        certificateData[category] || [];

    certificateGrid.innerHTML = "";


    if (certificates.length === 0) {

        certificateGrid.innerHTML = `
            <div class="vx-empty">
                <i class="fa-regular fa-folder-open"></i>
                <p>No certificates available.</p>
            </div>
        `;

        return;
    }


    certificates.forEach((certificate, index) => {

        const card =
            document.createElement("article");

        card.className = "vx-cert-card";

        card.style.animationDelay =
            `${index * 0.10}s`;


        card.innerHTML = `

            <div class="vx-cert-image">

                <img
                    src="${certificate.image}"
                    alt="${certificate.title} certificate"
                    loading="lazy"
                >

                <div class="vx-cert-overlay">

                    <button
                        class="vx-view-btn"
                        data-image="${certificate.image}">

                        <i class="fa-solid fa-expand"></i>

                        View Certificate

                    </button>

                </div>

            </div>


            <div class="vx-cert-content">

                <div class="vx-cert-top">

                    <span class="vx-cert-category">

                        ${
                            category === "technical"
                                ? "Technical"
                                : category === "sports"
                                ? "Sports"
                                : "Beyond Academics"
                        }

                    </span>

                    <span class="vx-cert-number">

                        ${String(index + 1).padStart(2, "0")}

                    </span>

                </div>


                <h3>
                    ${certificate.title}
                </h3>


                <p class="vx-cert-org">
                    ${certificate.organization}
                </p>


                <div class="vx-experience">

                    <div class="vx-experience-title">

                        <i class="fa-solid fa-lightbulb"></i>

                        My Experience

                    </div>

                    <p>
                        ${certificate.experience}
                    </p>

                </div>

            </div>

        `;


        certificateGrid.appendChild(card);

    });


    /* Add popup listeners */

    document
        .querySelectorAll(".vx-view-btn")
        .forEach(button => {

            button.addEventListener(
                "click",
                function () {

                    openCertificate(
                        this.dataset.image
                    );

                }
            );

        });

}


/* =========================================================
   TAB SWITCHING
========================================================= */

certificateTabs.forEach(tab => {

    tab.addEventListener("click", function () {

        certificateTabs.forEach(item => {

            item.classList.remove("active");

        });


        this.classList.add("active");


        const category =
            this.dataset.category;


        loadCertificates(category);

    });

});


/* =========================================================
   OPEN CERTIFICATE
========================================================= */

function openCertificate(image) {

    if (!certificateModal ||
        !certificateModalImage) {

        return;

    }

    certificateModalImage.src = image;

    certificateModal.classList.add("show");

    document.body.style.overflow = "hidden";

}


/* =========================================================
   CLOSE CERTIFICATE
========================================================= */

function closeCertificate() {

    if (!certificateModal) {
        return;
    }

    certificateModal.classList.remove("show");

    document.body.style.overflow = "";

}


/* Close button */

if (certificateClose) {

    certificateClose.addEventListener(
        "click",
        closeCertificate
    );

}


/* Click outside image */

if (certificateModal) {

    certificateModal.addEventListener(
        "click",
        function (event) {

            if (
                event.target === certificateModal
            ) {

                closeCertificate();

            }

        }
    );

}


/* ESC key */

document.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Escape") {

            closeCertificate();

        }

    }
);


/* =========================================================
   LOAD TECHNICAL FIRST
========================================================= */

loadCertificates("technical");

/* =========================================================
   HERO TYPING ANIMATION
========================================================= */

const typingText = document.getElementById("typingText");

if (typingText) {

    const roles = [
        "Frontend Developer",
        "Web Developer",
        "CSE Student",
        "Java Learner"
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;


    function typeRole() {

        const currentRole =
            roles[roleIndex];


        if (!deleting) {

            typingText.textContent =
                currentRole.substring(
                    0,
                    charIndex + 1
                );

            charIndex++;


            if (
                charIndex ===
                currentRole.length
            ) {

                deleting = true;

                setTimeout(
                    typeRole,
                    1500
                );

                return;

            }

        } else {

            typingText.textContent =
                currentRole.substring(
                    0,
                    charIndex - 1
                );

            charIndex--;


            if (charIndex === 0) {

                deleting = false;

                roleIndex =
                    (roleIndex + 1) %
                    roles.length;

            }

        }


        setTimeout(
            typeRole,
            deleting ? 55 : 90
        );

    }


    typeRole();

}