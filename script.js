document.getElementById("bookingForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let checkin = document.getElementById("checkin").value;
  let checkout = document.getElementById("checkout").value;
  let guests = document.getElementById("guests").value;
  let roomType = document.getElementById("roomType").value;

  if (new Date(checkin) >= new Date(checkout)) {
    alert("Check-out date must be after Check-in date!");
    return;
  }

  document.getElementById("confirmation").innerHTML =
    `✅ Booking Confirmed! <br>
     Check-in: ${checkin} | Check-out: ${checkout} <br>
     Guests: ${guests} | Room: ${roomType}`;
});
