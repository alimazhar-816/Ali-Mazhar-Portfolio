
let assignments = [

    // Add your assignments here

    // Example:

    // {
    //     number: 1,
    //     title: "Assignment No. 1",
    //     description: "My first HTML and CSS assignment.",
    //     link: "assignments/assignment-1/index.html"
    // }

];

let assignmentList = document.getElementById("assignmentList");

if (assignments.length === 0) {

    assignmentList.innerHTML = `
        <p class="empty-message">
            My assignments will be added here soon.
            Please check back later!
        </p>
    `;

} else {

    assignments.forEach(function(item) {

        assignmentList.innerHTML += `
            <div class="assignment-card">

                <p class="assignment-number">
                    ASSIGNMENT ${item.number}
                </p>

                <h3>${item.title}</h3>

                <p>${item.description}</p>

                <a class="assignment-button"
                   href="${item.link}"
                   target="_blank">
                    View Output
                </a>

            </div>
        `;

    });

}
