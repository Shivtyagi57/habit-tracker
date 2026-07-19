let habits = JSON.parse(localStorage.getItem("habits")) || [];

// =======================
// Add Habit
// =======================
function addHabit() {

    const input = document.getElementById("habitInput");
    const name = input.value.trim();

    if (name === "") {
        alert("Please enter a habit!");
        return;
    }

    habits.push({
        name: name,
        completed: false
    });

    input.value = "";

    saveHabits();
    showHabits();
}

// =======================
// Show Habits
// =======================
function showHabits() {

    const list = document.getElementById("habitList");

    list.innerHTML = "";

    habits.forEach((habit, index) => {

        list.innerHTML += `
        <li class="${habit.completed ? "done" : ""}">

            <input
                type="checkbox"
                ${habit.completed ? "checked" : ""}
                onchange="toggleHabit(${index})">

            <span>${habit.name}</span>

            <button onclick="editHabit(${index})">✏️</button>

            <button onclick="deleteHabit(${index})">🗑️</button>

        </li>
        `;

    });

    updateProgress();
}

// =======================
// Complete Habit
// =======================
function toggleHabit(index) {

    habits[index].completed = !habits[index].completed;

    saveHabits();

    showHabits();

}

// =======================
// Delete Habit
// =======================
function deleteHabit(index) {

    habits.splice(index, 1);

    saveHabits();

    showHabits();

}

// =======================
// Edit Habit
// =======================
function editHabit(index) {

    let newHabit = prompt("Edit Habit", habits[index].name);

    if (newHabit === null) return;

    newHabit = newHabit.trim();

    if (newHabit === "") {
        alert("Habit cannot be empty!");
        return;
    }

    habits[index].name = newHabit;

    saveHabits();

    showHabits();

}

// =======================
// Save Local Storage
// =======================
function saveHabits() {

    localStorage.setItem("habits", JSON.stringify(habits));

}

// =======================
// Progress Bar
// =======================
function updateProgress() {

    const progress = document.getElementById("progressBar");

    if (!progress) return;

    if (habits.length === 0) {

        progress.style.width = "0%";
        return;

    }

    const completed = habits.filter(h => h.completed).length;

    const percent = (completed / habits.length) * 100;

    progress.style.width = percent + "%";

}

// =======================
// Gemini AI Suggestion
// =======================
// =======================
// AI Suggestion (Without API)
// =======================
// =======================
// Smart AI Suggestion (Without API)
// =======================
function getAISuggestion() {

    const ai = document.getElementById("aiResponse");

    if (habits.length === 0) {
        ai.innerHTML = `
            <h3>🤖 AI Suggestion</h3>
            <p>Add some habits first.</p>
        `;
        return;
    }

    let output = [];

    habits.forEach(habit => {

        const name = habit.name.toLowerCase();

        if (name.includes("run")) {
            output.push("🏃 Keep running at least 30 minutes daily.");
        }

        if (name.includes("gym") || name.includes("workout")) {
            output.push("💪 Eat enough protein and take proper rest.");
        }

        if (name.includes("study") || name.includes("read")) {
            output.push("📚 Try the Pomodoro Technique (25 min study + 5 min break).");
        }

        if (name.includes("code") || name.includes("coding")) {
            output.push("💻 Practice coding every day.");
        }

        if (name.includes("water")) {
            output.push("💧 Drink at least 3 litres of water daily.");
        }

        if (name.includes("sleep")) {
            output.push("😴 Sleep 7-8 hours every night.");
        }

        if (name.includes("walk")) {
            output.push("🚶 Walk at least 20 minutes daily.");
        }

        if (name.includes("meditation") || name.includes("meditate")) {
            output.push("🧘 Meditate for 10 minutes every morning.");
        }

        if (name.includes("yoga")) {
            output.push("🧎 Practice yoga for better flexibility.");
        }

        if (name.includes("fruit")) {
            output.push("🍎 Eat one seasonal fruit every day.");
        }

        if (name.includes("book")) {
            output.push("📖 Reading books daily improves knowledge.");
        }

    });

    // Duplicate suggestions remove
    output = [...new Set(output)];

    // Default suggestion
    if (output.length === 0) {
        output.push("✨ Stay consistent. Small habits create big results.");
    }

    // Random Motivation
    const motivation = [
        "🔥 Success is built one habit at a time.",
        "🚀 Consistency beats motivation.",
        "💯 Never break your streak.",
        "🏆 Small habits create big achievements.",
        "⭐ Believe in yourself and keep improving."
    ];

    const random =
        motivation[Math.floor(Math.random() * motivation.length)];

    ai.innerHTML = `
        <h3>🤖 AI Suggestion</h3>
        <p>${output.join("<br><br>")}</p>
        <hr>
        <p><b>💡 Motivation:</b> ${random}</p>
    `;
}
// =======================
// Enter Key Support
// =======================
document.getElementById("habitInput").addEventListener("keypress", function (e) {

    if (e.key === "Enter") {

        addHabit();

    }

});

// =======================
// Load
// =======================
showHabits();