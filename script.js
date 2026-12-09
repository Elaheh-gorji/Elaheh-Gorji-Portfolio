const projects = [
    {
        title: "Personal Portfolio Project",
        category: "Web Development",
        description: "A responsive portfolio website to showcase my skills and projects.",
        image: "images/pic5.jpg",
        technologies: ["HTML", "CSS", "JavaScript"],
        link: "#"
    },
    {
        title: "Software Engineer Project",
        category: "Software Engineer",
        description: "A software engineer project with modern technologies.",
        image: "images/pic4.jpg",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        link: "#"
    }
];
const projectGrid = document.querySelector(".projectGrid");
const searchInput = document.querySelector("#projectSearch");

console.log("Search input:", searchInput);
/* projectGrid.innerHTML = `
    <article class="projectCard">
    <div class="projectImage">
        <img src="${projects[0].image}" alt="${projects[0].title}">
        <span class="categoryBadge">${projects[0].category}</span>
    </div>
    <div class="projectContent">
        <h2>${projects[0].title}</h2>
        <p>${projects[0].description}</p>
        <div class="projectGridFooter">
        <div class="tech">
            <span>${projects[0].technologies[0]}</span>
            <span>${projects[0].technologies[1]}</span>
            <span>${projects[0].technologies[2]}</span>
        </div>
            <a href="${projects[0].link}" class="projectLink">View Project</a>
        </div>
    </div>
    </article>
    `;
    projects.forEach(function(project) {
    console.log(project.title);
});*/
projectGrid.innerHTML = "";
projects.forEach(function(project) {
    projectGrid.innerHTML += `
        <article class="projectCard">
            <div class="projectImage">
                <img src="${project.image}" alt="${project.title}">
                <span class="categoryBadge">${project.category}</span>
            </div>
            <div class="projectContent">
                <h2>${project.title}</h2>
                <p>${project.description}</p>
                <div class="projectGridFooter">
                    <div class="tech">
                        ${project.technologies.map(function(technology) {
                            return `<span>${technology}</span>`;
                        }).join("")}
                    </div>
                    <a href="${project.link}" class="projectLink">View Project</a>
                </div>
            </div>
        </article>
    `;

});

