// booking.js

async function populateRoomSelect() {
    const select = document.getElementById("room-select");
    const rooms = await getRooms();

    for (const room of rooms) {
        const option = document.createElement("option");
        option.value = room.id;
        option.textContent = room.name;
        select.appendChild(option);
    }
}

async function handleBookingSubmit(event) {
    event.preventDefault();

    const statusEl = document.getElementById("form-status");

    const bookingData = {
        roomId: document.getElementById("room-select").value,
        clubName: document.getElementById("club-name").value,
        date: document.getElementById("date").value,
        startTime: document.getElementById("start-time").value,
        endTime: document.getElementById("end-time").value,
        purpose: document.getElementById("purpose").value
    };

    console.log(bookingData);

    try {
        await createBooking(bookingData);

        statusEl.textContent = "Booking submitted successfully!";
        statusEl.classList.remove("error");
        statusEl.classList.add("success");

        event.target.reset();
    } catch (error) {
        statusEl.textContent = "Unable to submit booking.";
        statusEl.classList.remove("success");
        statusEl.classList.add("error");
    }
}

document.addEventListener("DOMContentLoaded", () => {
    populateRoomSelect();

    document.getElementById("booking-form")
        .addEventListener("submit", handleBookingSubmit);
});