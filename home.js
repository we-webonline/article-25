import { db, ref, onValue,} from './firebase.js';

const track = document.getElementById('carouselTrack');
track.className = 'carousel-track';

function loadCarousel() {
    track.innerHTML = '';
    onValue(ref(db, 'carousel'), (snapshot) => {
        const images = [];
        snapshot.forEach((child) => {
            images.push(child.val().url);
        });
        // Limit to 15 images
        const limitedImages = images.slice(0, 15);
        track.innerHTML = '';
        limitedImages.forEach((url) => {
            const img = document.createElement('img');
            img.src = url;
            img.loading = 'lazy';
            track.appendChild(img);
        });
        
        const dots = document.querySelectorAll('.dot');
        let currentIndex = 0;
        
        function updateCarousel(index) {
            track.style.transform = `translateX(-${index * 100}%)`;
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === index);
            });
        }
        
        // Auto-slide every 3 seconds
        setInterval(() => {
            currentIndex = (currentIndex + 1) % 5; // Cycle through 5 dots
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
    }, { onlyOnce: true });
}
loadCarousel();

function loadTeams() {
    onValue(ref(db, 'teams'), (snapshot) => {
        const teams = [];
        snapshot.forEach((child) => {
            teams.push({ id: child.key, ...child.val() });
        });
        teams.sort((a, b) => b.points - a.points);
        const resultsDiv = document.getElementById('results');
        resultsDiv.innerHTML = '';
        teams.slice(0, 3).forEach((team, i) => {
            const place = i === 0 ? 'first' : i === 1 ? 'second' : 'third';
            const medalSrc = i === 0 ? 'gold-medal.png' : i === 1 ? 'silver-medal.png' : 'bronze-medal.png';
            const div = document.createElement('div');
            div.className = `result-box ${place}`;
            div.style.backgroundColor = team.color;
            div.innerHTML = `
                <img src="${medalSrc}" alt="${place} medal" class="medal">
                <p>${team.name} - ${team.points} pts</p>
            `;
            resultsDiv.appendChild(div);
        });
    }, { onlyOnce: true });
}
loadTeams();

// Hamburger menu toggle
document.querySelector('.hamburger').addEventListener('click', () => {
    document.querySelector('.navbar').classList.toggle('active');
});