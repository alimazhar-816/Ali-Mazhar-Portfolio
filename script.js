
let assignments = [

    {
        number: 12,
        title: "Airbnb Homepage Replica",
        description: "A homepage replica using HTML, CSS Grid, Flexbox and Hover Effects.",
        link: "Assignments/Assignment NO 12/index.html"
    },

    {
        number: 13,
        title: "CauseHouse Homepage Replica",
        description: "A homepage replica using CSS Grid, Flexbox, Pseudo-classes, Pseudo-elements, Font Awesome and Google Fonts.",
        link: "Assignments/Assignment NO 13/index.html"
    },

    {
        number: 14,
        title: "CauseHouse Responsive Website",
        description: "A responsive website using HTML, CSS and Media Queries for Desktop, Tablet and Mobile.",
        link: "Assignments/Assignment NO 14/index.html"
    },

    {
        number: 15,
        title: "Boston Globe Responsive Website Replica",
        description: "A responsive website replica using various CSS concepts.",
        link: "Assignments/Assignment NO 15/index.html"
    }

];

document.addEventListener("DOMContentLoaded", function () {

    let assignmentList = document.getElementById("assignmentList");

    if (!assignmentList) {
        console.error("assignmentList element not found in HTML.");
        return;
    }

    assignmentList.innerHTML = assignments.map(function (item) {

        return `
            <div class="assignment-card">

                <p class="assignment-number">
                    ASSIGNMENT ${item.number}
                </p>

                <h3>${item.title}</h3>

                <p>${item.description}</p>

                <a class="assignment-button"
                   href="${item.link}"
                   target="_blank"
                   rel="noopener noreferrer">
                    View Output
                </a>

            </div>
        `;

    }).join("");

});
