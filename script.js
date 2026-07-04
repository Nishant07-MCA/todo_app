// ======================
// SIGNUP
// ======================

function signup(){

    const name =
        document.getElementById(
            "name"
        ).value;

    const email =
        document.getElementById(
            "email"
        ).value;

    const password =
        document.getElementById(
            "password"
        ).value;

    if(
        !name ||
        !email ||
        !password
    ){
        alert(
            "Please fill all fields"
        );
        return;
    }

    const user = {
        name,
        email,
        password
    };

    localStorage.setItem(
        "user",
        JSON.stringify(user)
    );

    alert(
        "Account Created Successfully!"
    );

    window.location.href =
        "login.html";
}



// ======================
// LOGIN
// ======================

function login(){

    const email =
        document.getElementById(
            "loginEmail"
        ).value;

    const password =
        document.getElementById(
            "loginPassword"
        ).value;

    const user =
        JSON.parse(
            localStorage.getItem(
                "user"
            )
        );

    if(
        user &&
        user.email === email &&
        user.password === password
    ){

        localStorage.setItem(
            "loggedIn",
            "true"
        );

        alert(
            "Login Successful!"
        );

        window.location.href =
            "dashboard.html";
    }
    else{

        alert(
            "Invalid Email or Password"
        );
    }
}



// ======================
// FORGOT PASSWORD
// ======================

function resetPassword(){

    const email =
        document.getElementById(
            "forgotEmail"
        ).value;

    const newPassword =
        document.getElementById(
            "newPassword"
        ).value;

    let user =
        JSON.parse(
            localStorage.getItem(
                "user"
            )
        );

    if(
        user &&
        user.email === email
    ){

        user.password =
            newPassword;

        localStorage.setItem(
            "user",
            JSON.stringify(user)
        );

        alert(
            "Password Updated Successfully!"
        );

        window.location.href =
            "login.html";
    }
    else{

        alert(
            "Email Not Found"
        );
    }
}



// ======================
// TODO STORAGE
// ======================

let todos =
    JSON.parse(
        localStorage.getItem(
            "todos"
        )
    ) || [];



// ======================
// ADD TASK
// ======================

function addTask(){

    const task =
        document.getElementById(
            "taskInput"
        ).value;

    if(
        task.trim() === ""
    ){
        alert(
            "Enter a task"
        );
        return;
    }

    todos.push(task);

    localStorage.setItem(
        "todos",
        JSON.stringify(todos)
    );

    document.getElementById(
        "taskInput"
    ).value = "";

    displayTasks();
}



// ======================
// DELETE TASK
// ======================

function deleteTask(index){

    todos.splice(
        index,
        1
    );

    localStorage.setItem(
        "todos",
        JSON.stringify(todos)
    );

    displayTasks();
}



// ======================
// DISPLAY TASKS
// ======================

function displayTasks(){

    const taskDiv =
        document.getElementById(
            "tasks"
        );

    if(!taskDiv)
        return;

    taskDiv.innerHTML =
        "";

    todos.forEach(
        (task,index)=>{

        taskDiv.innerHTML +=
        `
        <div class="task">

            <span>
                ${task}
            </span>

            <button
                onclick=
                "deleteTask(${index})">

                Delete

            </button>

        </div>
        `;
    });

    const count =
        document.getElementById(
            "count"
        );

    if(count){

        count.innerText =
            "Total Tasks : "
            + todos.length;
    }
}



// ======================
// WELCOME MESSAGE
// ======================

const user =
    JSON.parse(
        localStorage.getItem(
            "user"
        )
    );

const welcome =
    document.getElementById(
        "welcome"
    );

if(
    welcome &&
    user
){

    welcome.innerText =
        "Welcome, "
        + user.name
        + " 👋";
}



// ======================
// LOGOUT
// ======================

function logout(){

    localStorage.removeItem(
        "loggedIn"
    );

    alert(
        "Logged Out Successfully"
    );

    window.location.href =
        "login.html";
}



// ======================
// AUTO LOAD TASKS
// ======================

displayTasks();