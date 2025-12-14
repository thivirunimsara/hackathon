let db;

const request = indexedDB.open("AegisDB", 1);

request.onsuccess = function (e) {
    db = e.target.result;
    trySync();
};

// Run sync when internet comes back
window.addEventListener("online", trySync);

function trySync() {
    if (!navigator.onLine) {
        console.log("Offline - not syncing");
        return;
    }

    const tx = db.transaction("incidents", "readonly");
    const store = tx.objectStore("incidents");

    store.getAll().onsuccess = function (e) {
        const incidents = e.target.result;

        incidents
            .filter(i => !i.synced)
            .forEach(sendToServer);
    };
}

function sendToServer(incident) {
    fetch("http://localhost:3000/reports", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(incident)
    })
    .then(res => res.json())
    .then(() => markAsSynced(incident.id))
    .catch(() => console.log("Sync failed"));
}

function markAsSynced(id) {
    const tx = db.transaction("incidents", "readwrite");
    const store = tx.objectStore("incidents");

    store.get(id).onsuccess = function (e) {
        const item = e.target.result;
        item.synced = true;
        store.put(item);
        console.log("Marked as synced:", id);
    };
}
