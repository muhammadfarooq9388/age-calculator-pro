const dobInput = document.getElementById("dob");

const yearsEl = document.getElementById("years");
const monthsEl = document.getElementById("months");
const daysEl = document.getElementById("days");

const totalMonthsEl = document.getElementById("totalMonths");
const totalWeeksEl = document.getElementById("totalWeeks");
const totalDaysEl = document.getElementById("totalDays");
const totalHoursEl = document.getElementById("totalHours");
const totalMinutesEl = document.getElementById("totalMinutes");
const totalSecondsEl = document.getElementById("totalSeconds");

const birthDayEl = document.getElementById("birthDay");
const zodiacEl = document.getElementById("zodiac");
const nextBirthdayEl = document.getElementById("nextBirthday");

const mercuryAgeEl = document.getElementById("mercuryAge");
const venusAgeEl = document.getElementById("venusAge");
const marsAgeEl = document.getElementById("marsAge");
const jupiterAgeEl = document.getElementById("jupiterAge");

const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");

const birthdayMessage =
document.getElementById("birthdayMessage");

const historyBox =
document.getElementById("history");

const themeBtn =
document.getElementById("themeBtn");

// Calculate Age
function calculateAge() {

    const dobValue = dobInput.value;

    if (!dobValue) {
        showToast("Please Select Date Of Birth");
        return;
    }

    const birthDate = new Date(dobValue);
    const today = new Date();

    let years =
        today.getFullYear() -
        birthDate.getFullYear();

    let months =
        today.getMonth() -
        birthDate.getMonth();

    let days =
        today.getDate() -
        birthDate.getDate();

    if (days < 0) {
        months--;
        days += 30;
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    yearsEl.textContent = years;
    monthsEl.textContent = months;
    daysEl.textContent = days;

    const diff =
        today - birthDate;

    const totalDays =
        Math.floor(
            diff / (1000 * 60 * 60 * 24)
        );

    const totalWeeks =
        Math.floor(totalDays / 7);

    const totalMonths =
        years * 12 + months;

    const totalHours =
        totalDays * 24;

    const totalMinutes =
        totalHours * 60;

    const totalSeconds =
        totalMinutes * 60;

    totalMonthsEl.textContent =
        totalMonths.toLocaleString();

    totalWeeksEl.textContent =
        totalWeeks.toLocaleString();

    totalDaysEl.textContent =
        totalDays.toLocaleString();

    totalHoursEl.textContent =
        totalHours.toLocaleString();

    totalMinutesEl.textContent =
        totalMinutes.toLocaleString();

    totalSecondsEl.textContent =
        totalSeconds.toLocaleString();

    // Day Of Birth

    const weekDays = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
    ];

    birthDayEl.textContent =
        weekDays[birthDate.getDay()];

    // Zodiac

    zodiacEl.textContent =
        getZodiacSign(
            birthDate.getDate(),
            birthDate.getMonth() + 1
        );

    // Next Birthday

    const nextBirthday =
        new Date(
            today.getFullYear(),
            birthDate.getMonth(),
            birthDate.getDate()
        );

    if (nextBirthday < today) {

        nextBirthday.setFullYear(
            today.getFullYear() + 1
        );
    }

    const daysLeft =
        Math.ceil(
            (nextBirthday - today) /
            (1000 * 60 * 60 * 24)
        );

    nextBirthdayEl.textContent =
        daysLeft + " Days";

    // Birthday Message

    if (
        today.getDate() ===
        birthDate.getDate()
        &&
        today.getMonth() ===
        birthDate.getMonth()
    ) {

        birthdayMessage.style.display =
            "block";

    } else {

        birthdayMessage.style.display =
            "none";
    }

    // Progress Bar

    const progress =
        Math.min(years, 100);

    progressFill.style.width =
        progress + "%";

    progressText.textContent =
        progress + "% Life Journey";

    // Planet Age

    mercuryAgeEl.textContent =
        (years / 0.24).toFixed(1);

    venusAgeEl.textContent =
        (years / 0.62).toFixed(1);

    marsAgeEl.textContent =
        (years / 1.88).toFixed(1);

    jupiterAgeEl.textContent =
        (years / 11.86).toFixed(1);

    // Save History

    saveHistory(
        dobValue +
        " → " +
        years +
        " Years"
    );

    showToast("Age Calculated");
}

// Zodiac Sign

function getZodiacSign(day, month) {

    if ((month == 3 && day >= 21) || (month == 4 && day <= 19))
        return "Aries";

    if ((month == 4 && day >= 20) || (month == 5 && day <= 20))
        return "Taurus";

    if ((month == 5 && day >= 21) || (month == 6 && day <= 20))
        return "Gemini";

    if ((month == 6 && day >= 21) || (month == 7 && day <= 22))
        return "Cancer";

    if ((month == 7 && day >= 23) || (month == 8 && day <= 22))
        return "Leo";

    if ((month == 8 && day >= 23) || (month == 9 && day <= 22))
        return "Virgo";

    if ((month == 9 && day >= 23) || (month == 10 && day <= 22))
        return "Libra";

    if ((month == 10 && day >= 23) || (month == 11 && day <= 21))
        return "Scorpio";

    if ((month == 11 && day >= 22) || (month == 12 && day <= 21))
        return "Sagittarius";

    if ((month == 12 && day >= 22) || (month == 1 && day <= 19))
        return "Capricorn";

    if ((month == 1 && day >= 20) || (month == 2 && day <= 18))
        return "Aquarius";

    return "Pisces";
}

// History

function saveHistory(item) {

    let history =
        JSON.parse(
            localStorage.getItem("ageHistory")
        ) || [];

    history.unshift(item);

    history = history.slice(0, 5);

    localStorage.setItem(
        "ageHistory",
        JSON.stringify(history)
    );

    loadHistory();
}

function loadHistory() {

    historyBox.innerHTML = "";

    let history =
        JSON.parse(
            localStorage.getItem("ageHistory")
        ) || [];

    history.forEach(item => {

        const div =
            document.createElement("div");

        div.className =
            "history-item";

        div.textContent =
            item;

        historyBox.appendChild(div);
    });
}

// Copy Result

function copyResult() {

    const text =
`Age: ${yearsEl.textContent} Years
Months: ${monthsEl.textContent}
Days: ${daysEl.textContent}
Zodiac: ${zodiacEl.textContent}
Next Birthday: ${nextBirthdayEl.textContent}`;

    navigator.clipboard.writeText(text);

    showToast("Result Copied");
}

// Download PDF

function downloadPDF() {

    window.print();
}

// Live Clock

function updateClock() {

    const now = new Date();

    const time =
        now.toLocaleTimeString();

    document.getElementById(
        "liveClock"
    ).textContent = time;
}

setInterval(
    updateClock,
    1000
);

updateClock();

// Theme Toggle

themeBtn.addEventListener(
    "click",
    () => {

        document.body.classList.toggle(
            "light-mode"
        );

        if (
            document.body.classList.contains(
                "light-mode"
            )
        ) {

            themeBtn.textContent =
                "🌙 Dark Mode";

        } else {

            themeBtn.textContent =
                "☀ Light Mode";
        }
    }
);

// Toast

function showToast(message) {

    const toast =
        document.getElementById("toast");

    toast.textContent =
        message;

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    }, 2000);
}

// Load History

loadHistory();