const year = document.getElementById("year");
const projectList = document.getElementById("project-list");
const themeButton = document.getElementById("theme-toggle");
const introScreen = document.getElementById("intro-screen");
const introEnter = document.getElementById("intro-enter");

year.textContent = new Date().getFullYear();

introEnter.addEventListener("click", () => {
    introScreen.classList.add("intro-screen-leaving");
    document.body.classList.remove("intro-active");

    window.setTimeout(() => {
        introScreen.hidden = true;
    }, 800);
});

function createProjectLink(url, label) {
    if (!url) {
        return "";
    }

    const isExternal = url.startsWith("http");
    const attributes = isExternal
        ? ' target="_blank" rel="noopener noreferrer"'
        : "";

    return `<a href="${url}"${attributes}>${label}</a>`;
}

fetch("data/projects.json")
    .then(response => {
        if (!response.ok) {
            throw new Error("项目数据加载失败");
        }

        return response.json();
    })
    .then(projects => {
        projects.forEach(project => {
            const card = document.createElement("article");
            card.className = "project-card";

            card.innerHTML = `
                <img src="${project.image}" alt="${project.title}项目预览图">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <p>技术：${project.technology.join(" / ")}</p>
                <div class="project-links">
                    ${createProjectLink(project.github, "GitHub")}
                    ${createProjectLink(project.demo, "在线查看")}
                    ${createProjectLink(project.detail, "查看详情")}
                </div>
            `;

            projectList.appendChild(card);
        });
    })
    .catch(error => {
        projectList.textContent = "项目暂时无法加载，请稍后重试。";
        console.error(error);
    });

function updateThemeButton() {
    const isDarkMode = document.body.classList.contains("dark-mode");
    themeButton.textContent = isDarkMode ? "☀️" : "🌙";
    themeButton.setAttribute(
        "aria-label",
        isDarkMode ? "切换到白天模式" : "切换到夜间模式"
    );
}

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
}

updateThemeButton();

themeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    const theme = document.body.classList.contains("dark-mode")
        ? "dark"
        : "light";

    localStorage.setItem("theme", theme);
    updateThemeButton();
});
