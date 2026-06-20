// Display Today's Date
const todayDate = document.getElementById("todayDate");

const today = new Date();

todayDate.innerHTML =
    "Today's Date: " + today.toLocaleDateString();


// Calculate Age Function
function calculateAge() {

    const dob = document.getElementById("dob").value;
    const result = document.getElementById("result");

    if (!dob) {
        result.style.display = "block";
        result.innerHTML =
            "<h3>⚠ Please select your Date of Birth</h3>";
        return;
    }

    const birthDate = new Date(dob);
    const currentDate = new Date();

    if (birthDate > currentDate) {
        result.style.display = "block";
        result.innerHTML =
            "<h3>❌ Date of Birth cannot be in the future</h3>";
        return;
    }

    // Age Calculation
    let years = currentDate.getFullYear() - birthDate.getFullYear();
    let months = currentDate.getMonth() - birthDate.getMonth();
    let days = currentDate.getDate() - birthDate.getDate();

    if (days < 0) {
        months--;

        const previousMonth = new Date(
            currentDate.getFullYear(),
            currentDate.getMonth(),
            0
        );

        days += previousMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    // Total Days Lived
    const totalDaysLived = Math.floor(
        (currentDate - birthDate) /
        (1000 * 60 * 60 * 24)
    );

    // Next Birthday Calculation
    let nextBirthday = new Date(
        currentDate.getFullYear(),
        birthDate.getMonth(),
        birthDate.getDate()
    );

    if (nextBirthday < currentDate) {
        nextBirthday.setFullYear(
            currentDate.getFullYear() + 1
        );
    }

    const daysUntilBirthday = Math.ceil(
        (nextBirthday - currentDate) /
        (1000 * 60 * 60 * 24)
    );

    result.style.display = "block";

    result.innerHTML = `
        <h2>🎉 Your Age</h2>

        <div class="age-box">
            ${years} Years
        </div>

        <div class="age-box">
            ${months} Months
        </div>

        <div class="age-box">
            ${days} Days
        </div>

        <hr>

        <div class="age-box">
            🗓 Total Days Lived
            <br>
            ${totalDaysLived.toLocaleString()} Days
        </div>

        <hr>

        <div class="age-box">
            🎂 Next Birthday In
            <br>
            ${daysUntilBirthday} Days
        </div>
    `;
}


// Dark Mode Toggle
function toggleTheme() {
    document.body.classList.toggle("dark-mode");
}