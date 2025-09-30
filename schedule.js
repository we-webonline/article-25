import { db, ref, onValue } from './firebase.js';

document.querySelector('.hamburger').addEventListener('click', () => {
    document.querySelector('.navbar').classList.toggle('active');
});

function loadSchedule() {
    onValue(ref(db, 'schedule'), (snapshot) => {
        const cardsSection = document.getElementById('scheduleCards');
        cardsSection.innerHTML = '';
        const colors = [
            getComputedStyle(document.documentElement).getPropertyValue('--color1').trim(),
            getComputedStyle(document.documentElement).getPropertyValue('--color2').trim(),
            getComputedStyle(document.documentElement).getPropertyValue('--color3').trim(),
            getComputedStyle(document.documentElement).getPropertyValue('--color4').trim(),
            getComputedStyle(document.documentElement).getPropertyValue('--color5').trim()
        ];
        snapshot.forEach((child) => {
            const s = child.val();
            const card = document.createElement('div');
            card.className = 'schedule-card';
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            card.style.backgroundColor = randomColor;
            card.innerHTML = `
                <h3>${s.program}</h3>
                <p>Category: ${s.category}</p>
                <p>Venue: ${s.venue}</p>
                <p>Time: ${s.time}</p>
            `;
            cardsSection.appendChild(card);
        });
    }, { onlyOnce: true }); // Prevent multiple listeners
}
loadSchedule();