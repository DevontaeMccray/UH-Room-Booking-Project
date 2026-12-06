// my-bookings.js

async function renderBookings() {
    const container = document.getElementById("bookings-list");
    const bookings = await getBookings();

    if (bookings.length === 0) {
        container.innerHTML = "<p>No bookings found.</p>";
        return;
    }

    container.innerHTML = "";

    for (const booking of bookings) {
        const item = document.createElement("div");
        item.className = "booking-item";

        const details = document.createElement("p");
        details.textContent = "Room: " + booking.roomId;

        const club = document.createElement("h3");
        club.textContent = booking.clubName;

        const date = document.createElement("p");
        date.textContent = "Date: " + booking.date;

        const time = document.createElement("p");
        time.textContent = booking.startTime + " - " + booking.endTime;

        const purpose = document.createElement("p");
        purpose.textContent = "Purpose: " + booking.purpose;

        const button = document.createElement("button");
        button.textContent = "Cancel";
        button.dataset.id = booking.id;

        button.addEventListener("click", () => {
            handleCancelClick(booking.id);
        });

        item.appendChild(club);
        item.appendChild(details);
        item.appendChild(date);
        item.appendChild(time);
        item.appendChild(purpose);
        item.appendChild(button);
        container.appendChild(item);
    }
}

async function handleCancelClick(bookingId) {
    await deleteBooking(bookingId);
    await renderBookings();
}

document.addEventListener("DOMContentLoaded", renderBookings);