let db;

const request = indexedDB.open("AegisDB", 1);

request.onupgradeneeded = function (e) {
    db = e.target.result;
    if (!db.objectStoreNames.contains("incidents")) {
        db.createObjectStore("incidents", { keyPath: "id" });
    }
};

request.onsuccess = function (e) {
    db = e.target.result;
    getLocation();
};

request.onerror = function () {
    alert("IndexedDB failed");
};

function getLocation() {
    if (!navigator.geolocation) {
        document.getElementById("location").value = "GPS not supported";
        return;
    }

    navigator.geolocation.getCurrentPosition(
        (pos) => {
            const lat = pos.coords.latitude.toFixed(5);
            const lon = pos.coords.longitude.toFixed(5);
            document.getElementById("location").value = `${lat}, ${lon}`;
        },
        () => {
            document.getElementById("location").value = "GPS unavailable";
        }
    );
}

document.getElementById("incidentForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const incident = {
        id: crypto.randomUUID(),
        type: document.getElementById("type").value,
        severity: document.getElementById("severity").value,
        location: document.getElementById("location").value,
        timestamp: new Date().toISOString(),
        synced: false
    };

    const tx = db.transaction("incidents", "readwrite");
    const store = tx.objectStore("incidents");
    store.add(incident);

    document.getElementById("message").style.color = "green";
    document.getElementById("message").textContent =
        "Saved locally. Will sync when online.";

    this.reset();
    getLocation();
});
