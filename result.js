import { db, ref, onValue } from './firebase.js';

document.querySelector('.hamburger').addEventListener('click', () => {
    document.querySelector('.navbar').classList.toggle('active');
});

function loadTeams() {
    onValue(ref(db, 'teams'), (snapshot) => {
        const teams = [];
        snapshot.forEach((child) => {
            teams.push({ id: child.key, ...child.val() });
        });
        teams.sort((a, b) => b.points - a.points);
        const teamsSection = document.getElementById('teams');
        teamsSection.innerHTML = '';
        teams.slice(0, 3).forEach((team, i) => {
            const place = i === 0 ? 'first' : i === 1 ? 'second' : 'third';
            const medalSrc = i === 0 ? 'gold-medal.png' : i === 1 ? 'silver-medal.png' : 'bronze-medal.png';
            const card = document.createElement('div');
            card.className = `team-card ${place}`;
            card.style.backgroundColor = team.color;
            card.innerHTML = `
                <img src="${medalSrc}" alt="${place} medal" class="medal">
                <h3>${team.name}</h3>
                <p>Points: ${team.points}</p>
            `;
            teamsSection.appendChild(card);
        });
    });
}
loadTeams();

function loadToppers() {
    onValue(ref(db, 'toppers'), (snapshot) => {
        const track = document.getElementById('toppers-track');
        track.innerHTML = '';
        const toppers = [];
        snapshot.forEach((child) => {
            toppers.push(child.val());
        });
        toppers.forEach((top) => {
            const card = document.createElement('div');
            card.className = 'category-card';
            card.style.backgroundColor = top.teamColor;
            card.innerHTML = `${top.category} - <span style="color: ${top.teamColor};">${top.candidate}</span> (<span style="color: ${top.teamColor};">${top.team}</span>)`;
            track.appendChild(card);
        });
        const slides = track.children;
        const dots = document.querySelectorAll('.dot');
        let currentIndex = 0;

        function updateCarousel(index) {
            const slidesPerDot = Math.ceil(slides.length / 4); // Divide slides among 4 dots
            track.style.transform = `translateX(-${index * slidesPerDot * 100}%)`;
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === index);
            });
        }

        // Auto-slide every 3 seconds
        setInterval(() => {
            currentIndex = (currentIndex + 1) % 4; // Cycle through 4 dots
            updateCarousel(currentIndex);
        }, 3000);

        // Dot click navigation
        dots.forEach((dot, i) => {
            dot.addEventListener('click', () => {
                currentIndex = i;
                updateCarousel(i);
            });
        });

        updateCarousel(0); // Initial state
    });
}
loadToppers();