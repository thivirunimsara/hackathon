const map = L.map("map").setView([7.0, 80.0], 8);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap"
}).addTo(map);

const tableBody = document.getElementById("reportTable");

function loadReports() {
    fetch("http://localhost:3000/reports")
        .then(res => res.json())
        .then(data => {
            tableBody.innerHTML = "";

            data.forEach(report => {
                // Table
                const tr = document.createElement("tr");
                tr.innerHTML = `
                    <td>${report.type}</td>
                    <td>${report.severity}</td>
                    <td>${report.location}</td>
                    <td>${new Date(report.timestamp).toLocaleString()}</td>
                `;
                tableBody.appendChild(tr);

                // Map
                if (report.location.includes(",")) {
                    const [lat, lon] = report.location.split(",").map(Number);
                    L.marker([lat, lon])
                        .addTo(map)
                        .bindPopup(`${report.type} (Severity ${report.severity})`);
                }
            });
        });
}

// Auto refresh every 5 seconds
loadReports();
setInterval(loadReports, 5000);
