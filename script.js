function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

function generateTimetable() {
    const input = document.getElementById("subjects").value;
    let subjects = input.split(",").map(s => s.trim());

    if (subjects.length < 5) {
        alert("Enter at least 5 subjects");
        return;
    }

    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
    const tableBody = document.querySelector("#timetable tbody");

    tableBody.innerHTML = "";

    days.forEach(day => {
        let shuffled = shuffle([...subjects]);
        let row = "<tr>";
        row += `<td>${day}</td>`;

        for (let i = 0; i < 5; i++) {
            row += `<td>${shuffled[i]}</td>`;
        }

        row += "</tr>";
        tableBody.innerHTML += row;
    });
}

// Save timetable
function saveTimetable() {
    const table = document.querySelector("#timetable tbody").innerHTML;
    localStorage.setItem("timetable", table);
    alert("Timetable Saved!");
}

// Load timetable
function loadTimetable() {
    const saved = localStorage.getItem("timetable");

    if (saved) {
        document.querySelector("#timetable tbody").innerHTML = saved;
    } else {
        alert("No saved timetable found");
    }
}