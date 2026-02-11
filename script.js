const titleInput = document.getElementById("titleInput");
const addTitleBtn = document.getElementById("addTitleBtn");
const sectionsContainer = document.getElementById("sectionsContainer");

document.addEventListener("DOMContentLoaded", loadSections);
addTitleBtn.addEventListener("click", addSection);

function addSection() {
    const title = titleInput.value.trim();
    if (title === "") return;

    const section = {
        id: Date.now(),
        title: title,
        tasks: []
    };

    const sections = getSections();
    sections.push(section);
    localStorage.setItem("sections", JSON.stringify(sections));

    renderSection(section);
    titleInput.value = "";
}

function renderSection(section) {
    const sectionDiv = document.createElement("div");
    sectionDiv.classList.add("section");
    sectionDiv.setAttribute("data-id", section.id);

    sectionDiv.innerHTML = `
        <h3>${section.title}</h3>
        <div class="task-input">
            <input type="text" placeholder="Add task...">
            <button>Add</button>
        </div>
        <ul></ul>
    `;

    const taskInput = sectionDiv.querySelector("input");
    const taskBtn = sectionDiv.querySelector("button");
    const taskList = sectionDiv.querySelector("ul");

    taskBtn.addEventListener("click", () => {
        const taskText = taskInput.value.trim();
        if (taskText === "") return;

        const task = {
            id: Date.now(),
            text: taskText,
            completed: false
        };

        const sections = getSections();
        const currentSection = sections.find(s => s.id === section.id);
        currentSection.tasks.push(task);

        localStorage.setItem("sections", JSON.stringify(sections));
        renderTask(taskList, task);
        taskInput.value = "";
    });

    section.tasks.forEach(task => renderTask(taskList, task));

    sectionsContainer.appendChild(sectionDiv);
}

function renderTask(taskList, task) {
    const li = document.createElement("li");
    li.textContent = task.text;
    taskList.appendChild(li);
}

function getSections() {
    return JSON.parse(localStorage.getItem("sections")) || [];
}

function loadSections() {
    const sections = getSections();
    sections.forEach(renderSection);
}
