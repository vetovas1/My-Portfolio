const year = document.getElementById("year");
const projectList = document.getElementById("project-list");
const themeButton = document.getElementById("theme-toggle");
const introScreen = document.getElementById("intro-screen");
const introEnter = document.getElementById("intro-enter");
const siteHeader = document.getElementById("site-header");
const siteNav = document.getElementById("site-nav");
const navToggle = document.getElementById("nav-toggle");
const navLinks = [...siteNav.querySelectorAll('a[href^="#"]')];

year.textContent = new Date().getFullYear();

introEnter.addEventListener("click", () => {
    introScreen.classList.add("intro-screen-leaving");
    document.body.classList.remove("intro-active");

    window.setTimeout(() => {
        introScreen.hidden = true;
    }, 800);
});

function closeMobileNav() {
    siteNav.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "打开导航菜单");
}

navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    navToggle.classList.toggle("open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "关闭导航菜单" : "打开导航菜单");
});

navLinks.forEach(link => {
    link.addEventListener("click", closeMobileNav);
});

window.addEventListener("scroll", () => {
    siteHeader.classList.toggle("scrolled", window.scrollY > 18);
});

const observedSections = navLinks
    .map(link => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        }

        navLinks.forEach(link => {
            link.classList.toggle(
                "active",
                link.getAttribute("href") === `#${entry.target.id}`
            );
        });
    });
}, {
    rootMargin: "-35% 0px -55%",
    threshold: 0
});

observedSections.forEach(section => sectionObserver.observe(section));

const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    rootMargin: "0px 0px -8%",
    threshold: 0.08
});

function observeReveal(item, delay = 0) {
    item.classList.add("reveal-item");
    item.style.setProperty("--reveal-delay", `${delay}ms`);
    revealObserver.observe(item);
}

document.querySelectorAll(
    ".section-heading, .about-layout, .about-stats, .skill-card, " +
    ".journey-item, .feedback-banner, .feedback-card, .contact-card"
).forEach((item, index) => observeReveal(item, Math.min(index % 4, 3) * 70));

function createProjectLink(url, label) {
    if (!url) {
        return "";
    }

    const isExternal = url.startsWith("http");
    const attributes = isExternal
        ? ' target="_blank" rel="noopener noreferrer"'
        : "";

    return `<a class="project-action" href="${url}"${attributes}>${label}<span aria-hidden="true">↗</span></a>`;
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
                <div class="project-image-wrap">
                    <img src="${project.image}" alt="${project.title}项目预览图"
                        width="1536" height="1024" loading="lazy" decoding="async">
                    <span class="project-status">${project.status}</span>
                </div>
                <div class="project-content">
                    <p class="project-index">PROJECT ${String(projects.indexOf(project) + 1).padStart(2, "0")}</p>
                    <h3>${project.title}</h3>
                    <p class="project-description">${project.description}</p>
                    <div class="project-tech">
                        ${project.technology.map(item => `<span>${item}</span>`).join("")}
                    </div>
                </div>
                <div class="project-links">
                    ${createProjectLink(project.github, "GitHub")}
                    ${createProjectLink(project.demo, "在线查看")}
                    ${createProjectLink(project.detail, "查看详情")}
                </div>
            `;

            projectList.appendChild(card);
            observeReveal(card);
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
