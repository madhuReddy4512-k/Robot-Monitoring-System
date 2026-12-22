function updateClock() {
    const clock = document.getElementById("clock");
    if (clock) {
        clock.textContent = new Date().toLocaleTimeString();
    }
}

updateClock();
setInterval(updateClock, 1000);

const rovers = [
    { id: "R-01", zone: "Library", status: "Online", battery: 92, temperature: 32, sonar: 120, speed: 1.2, distance: 2.4 },
    { id: "R-02", zone: "Admin Block", status: "Online", battery: 78, temperature: 35, sonar: 95, speed: 0.9, distance: 1.8 },
    { id: "R-03", zone: "R&D Block", status: "Online", battery: 65, temperature: 38, sonar: 140, speed: 1.5, distance: 3.1 },
    { id: "R-04", zone: "Hostel Gate", status: "Online", battery: 84, temperature: 33, sonar: 110, speed: 1.1, distance: 2.0 },
    { id: "R-05", zone: "Food Court", status: "Online", battery: 48, temperature: 41, sonar: 75, speed: 0.7, distance: 1.5 },
    { id: "R-06", zone: "Sports Arena", status: "Online", battery: 89, temperature: 31, sonar: 160, speed: 1.3, distance: 2.8 }
];

let selectedRover = rovers[0];

function renderFleet() {
    const body = document.getElementById("fleet-table");
    const search = document.getElementById("rover-search");

    if (!body) return;

    const query = search ? search.value.trim().toLowerCase() : "";
    const filteredRovers = rovers.filter(rover =>
        rover.id.toLowerCase().includes(query) ||
        rover.zone.toLowerCase().includes(query)
    );

    body.innerHTML = "";

    filteredRovers.forEach(rover => {
        const row = document.createElement("tr");
        if (rover.id === selectedRover.id) {
            row.classList.add("selected");
        }

        row.innerHTML = `
            <td>${rover.id}</td>
            <td>${rover.zone}</td>
            <td>${rover.status}</td>
            <td>${rover.battery}%</td>
            <td>${rover.temperature}°C</td>
            <td>${rover.sonar}cm</td>
            <td>${rover.speed}m/s</td>
        `;

        row.addEventListener("click", () => {
            selectedRover = rover;
            renderFleet();
        });

        body.appendChild(row);
    });
}

function updateDashboard() {
    const online = rovers.filter(rover => rover.status === "Online").length;
    const averageBattery = rovers.reduce((sum, rover) => sum + rover.battery, 0) / rovers.length;
    const distance = rovers.reduce((sum, rover) => sum + rover.distance, 0);

    document.getElementById("online-count").textContent = `${online}/${rovers.length}`;
    document.getElementById("average-battery").textContent = `${averageBattery.toFixed(0)}%`;
    document.getElementById("distance-today").textContent = `${distance.toFixed(1)}km`;
    renderFleet();
}

const roverSearch = document.getElementById("rover-search");
if (roverSearch) {
    roverSearch.addEventListener("input", renderFleet);
}

window.addEventListener("load", updateDashboard);