// FORM VALIDATION
document.getElementById("form").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let error = document.getElementById("error");

    if (name === "" || email === "") {
        error.textContent = "All fields are required!";
        error.style.color = "red";
    } else if (!email.includes("@")) {
        error.textContent = "Enter valid email!";
        error.style.color = "red";
    } else {
        error.textContent = "Form submitted successfully!";
        error.style.color = "green";
    }
});


// TO-DO LIST WITH DELETE BUTTON
function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value;

    if (task === "") return;

    let li = document.createElement("li");

    let span = document.createElement("span");
    span.textContent = task;

    let delBtn = document.createElement("button");
    delBtn.textContent = "X";
    delBtn.classList.add("delete-btn");

    delBtn.onclick = function() {
        li.remove();
    };

    li.appendChild(span);
    li.appendChild(delBtn);

    document.getElementById("taskList").appendChild(li);

    input.value = "";
}