function updateDateTime() {
    const now = new Date();

    // Date formatting
    const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('date-display').textContent = now.toLocaleDateString(undefined, dateOptions);

    // Time formatting
    const timeOptions = { hour: '2-digit', minute: '2-digit', second: '2-digit' };
    document.getElementById('clock-display').textContent = now.toLocaleTimeString(undefined, timeOptions);
}

// Update clock every second
setInterval(updateDateTime, 1000);
updateDateTime();

// Smooth Scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
