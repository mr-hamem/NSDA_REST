
document.getElementById("reservationForm").addEventListener("submit", function (event) {

    event.preventDefault();

    // Input Values
    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;
    let date = document.getElementById("date").value;
    let guests = document.getElementById("guests").value;

    // Validation
    if (name == "" || phone == "" || date == "" || guests == "") {

        alert("Please fill all fields!");

    } else {

        alert("Table Reserved Successfully!");

        // Form Reset
        // document.getElementById("reservationForm").reset();
        reservationForm.reset();
    }

});

