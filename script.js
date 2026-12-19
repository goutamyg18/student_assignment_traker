
let assignments = JSON.parse(
    localStorage.getItem("assignments")
) || [];

const form = document.getElementById("assignmentForm");
const assignmentList = document.getElementById("assignmentList");

// Add a new assignment
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = document.getElementById("title").value;
    const subject = document.getElementById("subject").value;
    const priority = document.getElementById("priority").value;

    const assignment = {
        id: Date.now(),
        title: title,
        subject: subject,
        priority: priority,
        dueDate: dueDate,
        completed: false
    };

    assignments.push(assignment);

    saveAssignments();
    displayAssignments();

    form.reset();
});

// Save assignments in local storage
function saveAssignments() {
    localStorage.setItem(
        "assignments",
        JSON.stringify(assignments)
    );
}

// Display assignments
function displayAssignments() {
    assignmentList.innerHTML = "";

    assignments.forEach(function(assignment) {

        const div = document.createElement("div");

        div.className = "assignment";

        if (assignment.completed) {
            div.classList.add("completed-task");
        }

        const details = document.createElement("div");

        const heading = document.createElement("h3");
        heading.textContent = assignment.title;

        const subject = document.createElement("p");
        subject.textContent = "Subject: " + assignment.subject;

        const date = document.createElement("p");
        date.textContent = "Due Date: " + assignment.dueDate;

        const status = document.createElement("p");
        status.textContent = assignment.completed
            ? "Status: Completed"
            : "Status: Pending";

        details.append(heading, subject, date, status);

        const actions = document.createElement("div");
        actions.className = "actions";

        const completeButton = document.createElement("button");
        completeButton.className = "complete-btn";
        completeButton.textContent = assignment.completed
            ? "Undo"
            : "Complete";

        completeButton.addEventListener("click", function() {
            toggleStatus(assignment.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            deleteAssignment(assignment.id);
        });

        actions.append(completeButton, deleteButton);
        div.append(details, actions);

        assignmentList.appendChild(div);
    });

    updateSummary();
}

// Mark assignment as completed or pending
function toggleStatus(id) {
    assignments = assignments.map(function(assignment) {
        if (assignment.id === id) {
            assignment.completed = !assignment.completed;
        }

        return assignment;
    });

    saveAssignments();
    displayAssignments();
}

// Delete an assignment
function deleteAssignment(id) {
    assignments = assignments.filter(function(assignment) {
        return assignment.id !== id;
    });

    saveAssignments();
    displayAssignments();
}

// Update dashboard summary
function updateSummary() {
    const total = assignments.length;

    const completed = assignments.filter(function(assignment) {
        return assignment.completed;
    }).length;

    const pending = total - completed;

    document.getElementById("total").textContent = total;
    document.getElementById("pending").textContent = pending;
    document.getElementById("completed").textContent = completed;
}
displayAssignments();
const priority = document.createElement("p");
priority.textContent = "Priority: " + assignment.priority;
document.getElementById("statusFilter")
.addEventListener("change", function() {

    const filterValue = this.value;

    const filtered = assignments.filter(function(item) {

        if (filterValue === "pending") {
            return !item.completed;
        }

        if (filterValue === "completed") {
            return item.completed;
        }

        return true;
    });

    displayFilteredAssignments(filtered);
});