
const http = require("node:http");

const stock = [
    { id: 1, name: "Amoxicillin", quantity: 10, expiry: "2027-06-30" },
    { id: 2, name: "Amoxicillin", quantity: 5, expiry: "2026-12-31" },
    { id: 3, name: "Amoxicillin", quantity: 50, expiry: "2026-11-01" },
    { id: 4, name: "Paracetamol", quantity: 100, expiry: "2027-01-15" }
];

function getAvailableStock(medicineName, today = "2026-11-27") {
    const targetName = medicineName.toLowerCase();
    let available = 0;

    for (const batch of stock) {
        const sameMedicine = batch.name.toLowerCase() === targetName;
        const isUseable = batch.expiry >= today;

        if (sameMedicine && isUseable) {
            available += batch.quantity;
        }
    }

    return {
        medicine: medicineName,
        available
    };
}

const server = http.createServer((req, res) => {
    const url = new URL(req.url, "http://localhost:3000");

    if (req.method === "GET" && url.pathname === "/stock") {
        const medicine = url.searchParams.get("medicine");

        const result = getAvailableStock(medicine);

        res.setHeader("Content-Type", "application/json");
        res.statusCode = 200;
        res.end(JSON.stringify(result));
        return;
    }

    res.statusCode = 404;
    res.end("Not found");
});

if (require.main === module) {
    server.listen(3000, () => {
        console.log("Server running on http://localhost:3000");
    });
}

module.exports = { getAvailableStock };

