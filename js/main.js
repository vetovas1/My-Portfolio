const year = new Date().getFullYear();


document.getElementById("year").textContent = year;

fetch("data/projects.json")

.then(response => response.json())

.then(projects => {


const projectList =
document.getElementById("project-list");



projects.forEach(project => {


const card =
document.createElement("div");


card.className="project-card";



card.innerHTML = `


<img src="${project.image}">


<h3>
${project.title}
</h3>


<p>
${project.description}
</p>


<p>
技术：
${project.technology.join(" / ")}
</p>



<a href="${project.github}">
GitHub
</a>


<a href="${project.demo}">
在线查看
</a>


<a href="${project.detail}">
查看详情
</a>


`;


projectList.appendChild(card);



});


});

const themeButton =
document.getElementById("theme-toggle");


// 读取保存的主题

const savedTheme =
localStorage.getItem("theme");



if(savedTheme === "dark"){


document.body.classList.add(
"dark-mode"
);


}


// 点击按钮

themeButton.addEventListener(
"click",
function(){


document.body.classList.toggle(
"dark-mode"
);



// 判断当前状态

if(
document.body.classList.contains(
"dark-mode"
)
){


localStorage.setItem(
"theme",
"dark"
);


}else{


localStorage.setItem(
"theme",
"light"
);


}


});
