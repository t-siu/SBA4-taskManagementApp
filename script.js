let tasks = [];

const taskNameInput = document.getElementById("taskName");
const taskCategoryInput = document.getElementById("taskCategory");
const taskDeadLineInput = document.getElementById("taskDeadline");
const taskStatusInput = document.getElementById("taskStatus");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Filter dropdowns from filterStatus & filterCategory
const filterStatus = document.getElementById("filterStatus");
const filterCategory = document.getElementById("filterCategory");

// Adding Function
function addTask() {
    if (taskNameInput.value === "") {
        alert("Please enter a task name");
        return;
    }
    const newTask = {
        name: taskNameInput.value,
        category: taskCategoryInput.value,
        deadline: taskDeadLineInput.value,
        status: taskStatusInput.value
    };

    tasks.push(newTask);

    console.log("New task added: ", newTask);
    console.log("All tasks in array: ", tasks);

    taskNameInput.value = "";
    taskCategoryInput.value = "";
    taskDeadLineInput.value = "";
    taskStatusInput.value = "In Progress";

    // Update category dropdown
   updateCategoryFilter();

    // Display tasks
    displayTasks();
};

// Add Category filter dropdown function
function updateCategoryFilter() {
    const currentSelection = filterCategory.value;

    // create non-empty categorie from the task arrays
    const categories = [];
    for (let i = 0; i <tasks.length; i++) {
        if (tasks[i].category !== "" && !categories.includes(tasks[i].category)) {
            categories.push(tasks[i].category);
        }
    }

    // Create dropdown options
    filterCategory.innerHTML = '<option value="All">All</option>';
    for (let i = 0; i < categories.length; i++) {
        const option = document.createElement("option");
        option.value = categories[i];
        option.textContent = categories[i];
        filterCategory.appendChild(option);
    }

    // If previous selection still exists
    if (categories.includes(currentSelection)) {
        filterCategory.value = currentSelection;
    }
}

// Create a function to show filtered tasks
function displayTasks() {
    taskList.innerHTML = "";

    let today = new Date().toISOString().split("T")[0];
    const selectedStatus = filterStatus.value;
    const selectedCategory = filterCategory.value;

    for (let i = 0; i < tasks.length; i++) {
        let currentTask = tasks[i];
        // console.log("Looping task to index " + i + ":", currentTask);

        // 1. Update overdue status
        if (currentTask.deadline !== "" && currentTask.deadline < today && currentTask.status !== "Completed") {
            currentTask.status = "Overdue";
        }

        // 2. Check if tasks matches
        const matchesStatus = (selectedStatus === "All" || currentTask.status === selectedStatus);
        const matchesCategory = (selectedCategory === "All" || currentTask.category === selectedCategory);
        
        // Skip if task doesn't match both filters
        if (!matchesStatus || !matchesCategory) {
            continue;
        }

        const li = document.createElement("li");
        li.textContent = currentTask.name + " | " +
            currentTask.category + " | " + currentTask.deadline +
            " | " + currentTask.status;

        // Add button to update status
        const statusBtn = document.createElement("button");
        statusBtn.textContent = "Update Status";
        statusBtn.addEventListener("click", function () {
            if (tasks[i].status === "Not Started") {
                tasks[i].status = "In Progress";

            } else if (tasks[i].status === "In Progress" || tasks[i].status === "Overdue") {
                tasks[i].status = "Completed"
            } else {
                tasks[i].status = "Not Started";
            }
            displayTasks();
        });
        li.appendChild(statusBtn);
        taskList.appendChild(li);
    }
}

// Add Event Listeners
addTaskBtn.addEventListener("click", addTask);
filterStatus.addEventListener("change", displayTasks);
filterCategory.addEventListener("change", displayTasks);