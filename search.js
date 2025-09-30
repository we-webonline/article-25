import { db, ref, onValue } from './firebase.js';

function searchCandidate() {
    const query = document.getElementById('searchInput').value.toLowerCase().trim();
    if (!query) {
        document.getElementById('searchResults').innerHTML = '<p>Please enter a name or code to search.</p>';
        return;
    }
    onValue(ref(db, 'results'), (snapshot) => {
        const results = [];
        snapshot.forEach((child) => {
            const r = child.val();
            if (r.name.toLowerCase().includes(query) || r.code.toLowerCase().includes(query)) {
                results.push(r);
            }
        });
        const container = document.getElementById('searchResults');
        container.innerHTML = '';
        if (results.length === 0) {
            container.innerHTML = '<p>No results found.</p>';
            return;
        }
        results.forEach((r) => {
            const card = document.createElement('div');
            card.className = 'result-card';
            card.innerHTML = `
                <h3>${r.name} (${r.code})</h3>
                <p>Program: ${r.program}</p>
                <p>Class: ${r.class}</p>
                <p>Team: ${r.team}</p>
                <p>Prize: ${r.prize}</p>
                <p>Grade: ${r.grade}</p>
            `;
            container.appendChild(card);
        });
    }, { onlyOnce: true }); // Prevent multiple listeners
}

document.getElementById('searchInput').addEventListener('keyup', (e) => {
    if (e.key === 'Enter') searchCandidate();
});

// Trigger search on button click
document.querySelector('.search-btn').addEventListener('click', searchCandidate);