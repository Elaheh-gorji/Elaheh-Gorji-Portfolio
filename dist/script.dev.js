"use strict";

var projects = [{
  title: "Personal Portfolio Project",
  category: "Web Development",
  description: "A responsive portfolio website to showcase my skills and projects.",
  image: "images/pic5.jpg",
  technologies: ["HTML", "CSS", "JavaScript"],
  link: "#"
}, {
  title: "Software Engineer Project",
  category: "Software Engineer",
  description: "A software engineer project with modern technologies.",
  image: "images/pic4.jpg",
  technologies: ["HTML", "CSS", "JavaScript", "React"],
  link: "#"
}];
var projectGrid = document.querySelector(".projectGrid");
var searchInput = document.querySelector("#projectSearch");
searchInput.addEventListener("input", function () {
  var searchText = searchInput.value;
  console.log(searchText);
});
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

function renderProjects(projectList) {
  projectGrid.innerHTML = "";

  if (projectList.length === 0) {
    projectGrid.innerHTML = "<p class='noResults'>Project Not Found.</p>";
    return;
  }

  projectList.forEach(function (project) {
    projectGrid.innerHTML += "\n        <article class=\"projectCard\">\n            <div class=\"projectImage\">\n                <img src=\"".concat(project.image, "\" alt=\"").concat(project.title, "\">\n                <span class=\"categoryBadge\">").concat(project.category, "</span>\n            </div>\n            <div class=\"projectContent\">\n                <h2>").concat(project.title, "</h2>\n                <p>").concat(project.description, "</p>\n                <div class=\"projectGridFooter\">\n                    <div class=\"tech\">\n                        ").concat(project.technologies.map(function (technology) {
      return "<span>".concat(technology, "</span>");
    }).join(""), "\n                    </div>\n                    <a href=\"").concat(project.link, "\" class=\"projectLink\">View Project</a>\n                </div>\n            </div>\n        </article>\n    ");
  });
}

renderProjects(projects);
searchInput.addEventListener("input", function () {
  var searchText = searchInput.value.toLowerCase();
  var filteredProjects = projects.filter(function (project) {
    return project.title.toLowerCase().includes(searchText) || project.category.toLowerCase().includes(searchText) || project.description.toLowerCase().includes(searchText) || project.technologies.join(" ").toLowerCase().includes(searchText);
  });
  renderProjects(filteredProjects);
});