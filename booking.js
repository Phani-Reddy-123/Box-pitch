const initBookingForm = () =>
{
    const form = document.querySelector(".booking-form");

    if (!form) return;

    form.addEventListener("submit", (e) =>
    {
        e.preventDefault();

        const [
            nameInput,
            phoneInput,
            emailInput,
            dateInput,
            playersInput
        ] = form.querySelectorAll("input");

        const slotSelect = form.querySelector("select");

        const booking =
        {
            name: nameInput.value.trim(),
            phone: phoneInput.value.trim(),
            email: emailInput.value.trim(),
            date: dateInput.value,
            players: playersInput.value.trim(),
            slot: slotSelect.value
        };
        if (!booking.name)
        {
            alert("⚠ Please enter your full name");
            nameInput.focus();
            return;
        }

        if (booking.name.length < 3)
        {
            alert("⚠ Name must be at least 3 characters");
            nameInput.focus();
            return;
        }
     
        if (!booking.phone)
        {
            alert("⚠ Please enter phone number");
            phoneInput.focus();
            return;
        }

        if (!/^[0-9]{10}$/.test(booking.phone))
        {
            alert("⚠ Phone number must be exactly 10 digits");
            phoneInput.focus();
            return;
        }
        if (!booking.email)
        {
            alert("⚠ Please enter email address");
            emailInput.focus();
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(booking.email))
        {
            alert("⚠ Enter valid email address");
            emailInput.focus();
            return;
        }
        if (!booking.date)
        {
            alert("⚠ Please select booking date");
            dateInput.focus();
            return;
        }
        if (!booking.slot)
        {
            alert("⚠ Please select time slot");
            slotSelect.focus();
            return;
        }
        if (!booking.players)
        {
            alert("⚠ Please enter number of players");
            playersInput.focus();
            return;
        }
        if (booking.players < 2 || booking.players > 14)
        {
            alert("⚠ Players must be between 2 and 14");
            playersInput.focus();
            return;
        }

        console.log("Booking Details:", booking);

        alert(`✅ Booking Confirmed!

Name: ${booking.name}
Phone: ${booking.phone}
Email: ${booking.email}
Date: ${booking.date}
Slot: ${booking.slot}
Players: ${booking.players}`);

        form.reset();
    });
};

document.addEventListener("DOMContentLoaded", initBookingForm);