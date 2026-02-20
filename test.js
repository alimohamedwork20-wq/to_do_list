let task = document.getElementById('task');
let btn = document.getElementById('btn');
let removeAll = document.getElementById('removeAll');
let show = document.getElementsByClassName('show')[0];

// -------- data -------- //
let data = JSON.parse(localStorage.getItem('task')) || [];

// -------- add task -------- //
function sendData() { 
    if(task.value.trim() === ''){
        alert('من فضلك اكتب مهمة');
        return;
    }

    data.push(task.value);
    localStorage.setItem('task', JSON.stringify(data));
    task.value = '';

    showData();
}

// -------- show tasks -------- //
function showData() {
    let showTask = '<h1>Your Task</h1>';

    for(let i = 0; i < data.length; i++){
        showTask += `
        <div class="task">
            <span>${data[i]}</span>
            <button class="delete-btn" onclick="deleteTask(${i})">❌</button>
        </div>
        `;
    }

    show.innerHTML = showTask;
    updateCounter();
}

// -------- delete one task -------- //
function deleteTask(index){
    data.splice(index, 1);
    localStorage.setItem('task', JSON.stringify(data));
    showData();
}

// -------- delete all tasks -------- //
function deleteAll(){
    localStorage.removeItem('task');
    data = [];
    show.innerHTML = '<h1>Your Task</h1>';
    updateCounter();
}

// -------- counter -------- //
function updateCounter(){
    removeAll.innerHTML = `Remove all tasks (${data.length})`;
}

// -------- initial display -------- //
showData();
