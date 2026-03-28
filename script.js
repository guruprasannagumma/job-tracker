let jobs = [];

function addJob() {
    let company = document.getElementById("company").value;
    let role = document.getElementById("role").value;
    let status = document.getElementById("status").value;

    if(company === "" || role === "") {
        alert("Please fill all fields");
        return;
    }

    let job = { company, role, status };
    jobs.push(job);

    displayJobs();
}

function displayJobs() {
    let table = document.getElementById("jobList");
    table.innerHTML = "";

    jobs.forEach((job, index) => {
        let row = `
            <tr>
                <td>${job.company}</td>
                <td>${job.role}</td>
                <td>${job.status}</td>
                <td><button onclick="deleteJob(${index})">Delete</button></td>
            </tr>
        `;
        table.innerHTML += row;
    });
}

function deleteJob(index) {
    jobs.splice(index, 1);
    displayJobs();
}

function displayJobs() {
    let table = document.getElementById("jobList");
    table.innerHTML = "";

    localStorage.setItem("jobs", JSON.stringify(jobs));

    jobs.forEach((job, index) => {
        let row = `
            <tr>
                <td>${job.company}</td>
                <td>${job.role}</td>
                <td>${job.status}</td>
                <td><button onclick="deleteJob(${index})">Delete</button></td>
            </tr>
        `;
        table.innerHTML += row;
    });
}

window.onload = function() {
    let savedJobs = localStorage.getItem("jobs");
    if(savedJobs) {
        jobs = JSON.parse(savedJobs);
        displayJobs();
    }
}