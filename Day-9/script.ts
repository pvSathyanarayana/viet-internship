
interface Task {
    id: number;
    text: string;
    completed: boolean;
}


const taskInput = document.getElementById("taskInput") as HTMLInputElement;
const addBtn = document.getElementById("addBtn") as HTMLButtonElement;
const taskList = document.getElementById("taskList") as HTMLUListElement;
const taskCount = document.getElementById("taskCount") as HTMLParagraphElement;


let tasks: Task[] = JSON.parse(localStorage.getItem("tasks") || "[]");


function displayTasks(): void {
    taskList.innerHTML = "";

    tasks.forEach((task) => {
        const li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        const span = document.createElement("span");
        span.textContent = task.text;

        span.addEventListener("click", () => {
            task.completed = !task.completed;
            saveTasks();
            displayTasks();
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", () => {
            tasks = tasks.filter((item) => item.id !== task.id);
            saveTasks();
            displayTasks();
        });

        li.appendChild(span);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });

    taskCount.textContent = "Total Tasks: " + tasks.length;
}


function addTask(): void {
    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    const newTask: Task = {
        id: Date.now(),
        text: text,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    displayTasks();

    taskInput.value = "";
}


function saveTasks(): void {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


addBtn.addEventListener("click", addTask);


taskInput.addEventListener("keypress", (event: KeyboardEvent) => {
    if (event.key === "Enter") {
        addTask();
    }
});


displayTasks();