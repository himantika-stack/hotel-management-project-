// script.js (updated with better error handling)
function handleBooking(event) {
    event.preventDefault();

    try {
        // Get form values
        const fullName = document.getElementById('fullName').value;
        const email = document.getElementById('email').value;
        const checkInInput = document.getElementById('checkIn').value;
        const checkOutInput = document.getElementById('checkOut').value;
        const guests = document.getElementById('guests').value;
        const roomType = document.getElementById('roomType').value;

        // Check if all required fields are filled
        if (!fullName || !email || !checkInInput || !checkOutInput || !guests || !roomType) {
            alert('Please fill all required fields');
            return false;
        }

        // Convert dates
        const checkIn = new Date(checkInInput);
        const checkOut = new Date(checkOutInput);

        // Validate dates
        if (isNaN(checkIn.getTime()) || isNaN(checkOut.getTime())) {
            alert('Invalid date format');
            return false;
        }

        if (checkOut <= checkIn) {
            alert('Check-out date must be after check-in date');
            return false;
        }

        // Calculate nights and cost
        const oneDay = 24 * 60 * 60 * 1000;
        const nights = Math.round((checkOut - checkIn) / oneDay);

        let pricePerNight;
        switch(roomType) {
            case 'single': pricePerNight = 1050; break;
            case 'double': pricePerNight = 1200; break;
            case 'suite': pricePerNight = 2050; break;
            default:
                alert('Please select a valid room type');
                return false;
        }

        const totalCost = nights * pricePerNight;

        // Show confirmation
        const confirmation = document.getElementById('confirmation');
        const bookingDetails = document.getElementById('bookingDetails');

        if (!confirmation || !bookingDetails) {
            console.error('Confirmation elements not found');
            return false;
        }

        bookingDetails.innerHTML = `
            <p><strong>Name:</strong> ${fullName}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Check-in:</strong> ${checkIn.toDateString()}</p>
            <p><strong>Check-out:</strong> ${checkOut.toDateString()}</p>
            <p><strong>Guests:</strong> ${guests}</p>
            <p><strong>Room Type:</strong> ${roomType.charAt(0).toUpperCase() + roomType.slice(1)}</p>
            <p><strong>Nights:</strong> ${nights}</p>
            <p><strong>Total Cost:</strong> ₹${totalCost.toLocaleString('en-IN')}</p>
        `;

        document.getElementById('bookingForm').classList.add('hidden');
        confirmation.classList.remove('hidden');

        return false;
    } catch (error) {
        console.error('Error in handleBooking:', error);
        alert('An error occurred while processing your booking. Please try again.');
        return false;
    }
}

function resetForm() {
    try {
        const form = document.getElementById('bookingForm');
        const confirmation = document.getElementById('confirmation');
        
        if (!form || !confirmation) {
            console.error('Form or confirmation element not found');
            return;
        }

        form.reset();
        form.classList.remove('hidden');
        confirmation.classList.add('hidden');
    } catch (error) {
        console.error('Error in resetForm:', error);
        alert('An error occurred while resetting the form');
    }
}

// Set minimum date for check-in to today
try {
    const checkInInput = document.getElementById('checkIn');
    if (checkInInput) {
        checkInInput.min = new Date().toISOString().split('T')[0];
    }
} catch (error) {
    console.error('Error setting minimum date:', error);
} 