
// Dark Mode
function toggleMode() {
    document.body.classList.toggle("dark");
}

// To-Do
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function showTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((t,i)=>{
        list.innerHTML += `
        <li>
            ${t}
            <button onclick="deleteTask(${i})">❌</button>
        </li>`;
    });
}

function addTask() {
    let val = document.getElementById("taskInput").value;
    if(val==="") return;

    tasks.push(val);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    showTasks();
}

function deleteTask(i){
    tasks.splice(i,1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    showTasks();
}

showTasks();

// Weather API
function getWeather() {
    let city = document.getElementById("city").value;

    fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`)
    .then(res=>res.json())
    .then(data=>{
        let lat = data.results[0].latitude;
        let lon = data.results[0].longitude;

        fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`)
        .then(res=>res.json())
        .then(w=>{
            document.getElementById("cityName").innerText = city;
            document.getElementById("temp").innerText =
            w.current_weather.temperature + "°C";
        });
    });
} 