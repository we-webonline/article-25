import { db, ref, push, onValue, set, remove,  } from './firebase.js';

const resultForm = document.getElementById('resultForm');
const teamForm = document.getElementById('teamForm');
const topperForm = document.getElementById('topperForm');
const scheduleForm = document.getElementById('scheduleForm');
const resultsTable = document.querySelector('#resultsTable tbody');
const teamsTable = document.querySelector('#teamsTable tbody');
const toppersTable = document.querySelector('#toppersTable tbody');
const scheduleTable = document.querySelector('#scheduleTable tbody');
const resultSubmitBtn = document.getElementById('resultSubmitBtn');
const teamSubmitBtn = document.getElementById('teamSubmitBtn');
const topperSubmitBtn = document.getElementById('topperSubmitBtn');
const scheduleSubmitBtn = document.getElementById('scheduleSubmitBtn');
const loginBtn = document.getElementById('loginBtn');

// Hamburger menu toggle
document.querySelector('.hamburger').addEventListener('click', () => {
    document.querySelector('.navbar').classList.toggle('active');
});

// Attach login event listener
loginBtn.addEventListener('click', () => {
    const id = document.getElementById('id').value;
    const pass = document.getElementById('pass').value;
    if (id === 'afsal007' && pass === 'afsal') {
        document.getElementById('loginForm').style.display = 'none';
        document.getElementById('adminContent').style.display = 'block';
        renderAll();
        loadTeamsForSelect();
    } else {
        alert('Invalid ID or Password');
    }
});

async function loadTeamsForSelect() {
    onValue(ref(db, 'teams'), (snapshot) => {
        const select = document.getElementById('team');
        select.innerHTML = '<option value="">Select Team</option>';
        snapshot.forEach((child) => {
            const option = document.createElement('option');
            option.value = child.val().name;
            option.text = child.val().name;
            select.appendChild(option);
        });
    }, { onlyOnce: true });
}

resultForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const editId = document.getElementById('resultEditId').value;
    const data = {
        name: document.getElementById('studentName').value,
        code: document.getElementById('studentCode').value,
        program: document.getElementById('program').value,
        class: document.getElementById('class').value,
        team: document.getElementById('team').value,
        prize: document.getElementById('prize').value,
        grade: document.getElementById('grade').value
    };
    if (editId) {
        set(ref(db, 'results/' + editId), data);
        document.getElementById('resultEditId').value = '';
        resultSubmitBtn.textContent = 'Add Result';
    } else {
        push(ref(db, 'results'), data);
    }
    renderResults();
    resultForm.reset();
});

teamForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const editId = document.getElementById('teamEditId').value;
    const data = {
        name: document.getElementById('teamName').value,
        points: parseInt(document.getElementById('teamPoints').value),
        color: document.getElementById('teamColor').value
    };
    if (editId) {
        set(ref(db, 'teams/' + editId), data);
        document.getElementById('teamEditId').value = '';
        teamSubmitBtn.textContent = 'Add Team';
    } else {
        push(ref(db, 'teams'), data);
    }
    renderTeams();
    teamForm.reset();
    loadTeamsForSelect();
});

topperForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const editId = document.getElementById('topperEditId').value;
    const data = {
        candidate: document.getElementById('candidate').value,
        category: document.getElementById('category').value,
        team: document.getElementById('topperTeam').value,
        teamColor: document.getElementById('topperTeamColor').value
    };
    if (editId) {
        set(ref(db, 'toppers/' + editId), data);
        document.getElementById('topperEditId').value = '';
        topperSubmitBtn.textContent = 'Add Topper';
    } else {
        push(ref(db, 'toppers'), data);
    }
    renderToppers();
    topperForm.reset();
});

scheduleForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const editId = document.getElementById('scheduleEditId').value;
    const data = {
        category: document.getElementById('schedCategory').value,
        program: document.getElementById('programName').value,
        venue: document.getElementById('venue').value,
        time: document.getElementById('time').value
    };
    if (editId) {
        set(ref(db, 'schedule/' + editId), data);
        document.getElementById('scheduleEditId').value = '';
        scheduleSubmitBtn.textContent = 'Add Schedule';
    } else {
        push(ref(db, 'schedule'), data);
    }
    renderSchedule();
    scheduleForm.reset();
});

function addCarouselImage() {
    const url = document.getElementById('imageUrl').value.trim();
    if (!url) {
        alert('Please enter an image URL');
        return;
    }
    onValue(ref(db, 'carousel'), (snap) => {
        if (snap.size >= 15) {
            alert('Limit reached: 15 images max');
            return;
        }
        push(ref(db, 'carousel'), { url });
        document.getElementById('imageUrl').value = '';
        alert('Image URL added successfully');
    }, { onlyOnce: true });
}

function uploadCSV() {
    const file = document.getElementById('csvFile').files[0];
    if (!file) {
        alert('Please select a CSV file');
        return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
        const lines = e.target.result.split('\n').filter(l => l.trim());
        lines.forEach((line) => {
            const [name, code, program, className, team, prize, grade] = line.split(',');
            if (name && code) {
                push(ref(db, 'results'), { name, code, program, class: className, team, prize, grade });
            }
        });
        renderResults();
    };
    reader.readAsText(file);
}

function uploadScheduleCSV() {
    const file = document.getElementById('scheduleCsvFile').files[0];
    if (!file) {
        alert('Please select a CSV file');
        return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
        const lines = e.target.result.split('\n').filter(l => l.trim());
        lines.forEach((line) => {
            const [category, program, venue, time] = line.split(',');
            if (category && program) {
                push(ref(db, 'schedule'), { category, program, venue, time });
            }
        });
        renderSchedule();
    };
    reader.readAsText(file);
}

function renderResults() {
    onValue(ref(db, 'results'), (snapshot) => {
        resultsTable.innerHTML = '';
        snapshot.forEach((child) => {
            const r = child.val();
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${r.name}</td><td>${r.code}</td><td>${r.program}</td><td>${r.class}</td><td>${r.team}</td><td>${r.prize}</td><td>${r.grade}</td>
                <td><button class="action-btn edit-btn" onclick="editItem('results', '${child.key}')">Edit</button><button class="action-btn delete-btn" onclick="deleteItem('results', '${child.key}')">Delete</button></td>
            `;
            resultsTable.appendChild(row);
        });
    }, { onlyOnce: true });
}

function renderTeams() {
    onValue(ref(db, 'teams'), (snapshot) => {
        teamsTable.innerHTML = '';
        snapshot.forEach((child) => {
            const t = child.val();
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${t.name}</td><td>${t.points}</td><td>${t.color}</td>
                <td><button class="action-btn edit-btn" onclick="editItem('teams', '${child.key}')">Edit</button><button class="action-btn delete-btn" onclick="deleteItem('teams', '${child.key}')">Delete</button></td>
            `;
            teamsTable.appendChild(row);
        });
    }, { onlyOnce: true });
}

function renderToppers() {
    onValue(ref(db, 'toppers'), (snapshot) => {
        toppersTable.innerHTML = '';
        snapshot.forEach((child) => {
            const top = child.val();
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${top.candidate}</td><td>${top.category}</td><td>${top.team}</td><td>${top.teamColor}</td>
                <td><button class="action-btn edit-btn" onclick="editItem('toppers', '${child.key}')">Edit</button><button class="action-btn delete-btn" onclick="deleteItem('toppers', '${child.key}')">Delete</button></td>
            `;
            toppersTable.appendChild(row);
        });
    }, { onlyOnce: true });
}

function renderSchedule() {
    onValue(ref(db, 'schedule'), (snapshot) => {
        scheduleTable.innerHTML = '';
        snapshot.forEach((child) => {
            const s = child.val();
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${s.category}</td><td>${s.program}</td><td>${s.venue}</td><td>${s.time}</td>
                <td><button class="action-btn edit-btn" onclick="editItem('schedule', '${child.key}')">Edit</button><button class="action-btn delete-btn" onclick="deleteItem('schedule', '${child.key}')">Delete</button></td>
            `;
            scheduleTable.appendChild(row);
        });
    }, { onlyOnce: true });
}

function renderAll() {
    renderResults();
    renderTeams();
    renderToppers();
    renderSchedule();
}

window.editItem = function(col, id) {
    onValue(ref(db, col + '/' + id), (snap) => {
        const data = snap.val();
        if (col === 'results') {
            document.getElementById('resultEditId').value = id;
            document.getElementById('studentName').value = data.name;
            document.getElementById('studentCode').value = data.code;
            document.getElementById('program').value = data.program;
            document.getElementById('class').value = data.class;
            document.getElementById('team').value = data.team;
            document.getElementById('prize').value = data.prize;
            document.getElementById('grade').value = data.grade;
            resultSubmitBtn.textContent = 'Update Result';
        } else if (col === 'teams') {
            document.getElementById('teamEditId').value = id;
            document.getElementById('teamName').value = data.name;
            document.getElementById('teamPoints').value = data.points;
            document.getElementById('teamColor').value = data.color;
            teamSubmitBtn.textContent = 'Update Team';
        } else if (col === 'toppers') {
            document.getElementById('topperEditId').value = id;
            document.getElementById('candidate').value = data.candidate;
            document.getElementById('category').value = data.category;
            document.getElementById('topperTeam').value = data.team;
            document.getElementById('topperTeamColor').value = data.teamColor;
            topperSubmitBtn.textContent = 'Update Topper';
        } else if (col === 'schedule') {
            document.getElementById('scheduleEditId').value = id;
            document.getElementById('schedCategory').value = data.category;
            document.getElementById('programName').value = data.program;
            document.getElementById('venue').value = data.venue;
            document.getElementById('time').value = data.time;
            scheduleSubmitBtn.textContent = 'Update Schedule';
        }
    }, { onlyOnce: true });
};

window.deleteItem = function(col, id) {
    if (confirm('Delete?')) {
        remove(ref(db, col + '/' + id));
        renderAll();
    }
};