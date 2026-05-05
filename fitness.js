// fitness.js (updated version)
// Sample class schedule data
const scheduleData = {
    "09:00": ["Yoga", "Swimming", "Pilates", "Yoga", "Zumba"],
    "11:00": ["Cardio", "Yoga", "Swimming", "Pilates", "Yoga"],
    "15:00": ["Zumba", "Pilates", "Yoga", "Swimming", "Cardio"],
    "17:00": ["Swimming", "Cardio", "Zumba", "Yoga", "Pilates"]
};

// Populate schedule table
function populateSchedule() {
    const tbody = document.getElementById('schedule-body');
    for (const time in scheduleData) {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${time}</td>
            ${scheduleData[time].map(activity => `<td>${activity}</td>`).join('')}
        `;
        tbody.appendChild(row);
    }
}

// Book session function
function bookSession(event) {
    event.preventDefault();
    
    const booking = {
        name: document.getElementById('name').value,
        session: document.getElementById('session').value,
        date: document.getElementById('date').value
    };
    
    console.log('Booking Details:', booking);
    alert(`Booking Confirmed!\n
        Name: ${booking.name}\n
        Session: ${booking.session}\n
        Date: ${booking.date}`);
    
    document.getElementById('booking-form').reset();
}

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    populateSchedule();
    
    // Add form submission listener
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', bookSession);
    }
    
    // Set minimum date to today
    const dateInput = document.getElementById('date');
    if (dateInput) {
        dateInput.min = new Date().toISOString().split('T')[0];
    }
});