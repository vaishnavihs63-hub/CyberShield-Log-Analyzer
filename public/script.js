
// CyberShield - Security Log Analyzer

const logInput = document.getElementById("logInput");
const analyzeBtn = document.getElementById("analyzeBtn");
const sampleBtn = document.getElementById("sampleBtn");
const clearBtn = document.getElementById("clearBtn");

const totalLogs = document.getElementById("totalLogs");
const failedLogins = document.getElementById("failedLogins");
const suspiciousIPs = document.getElementById("suspiciousIPs");
const securityAlerts = document.getElementById("securityAlerts");

const resultsBody = document.getElementById("resultsBody");
const alertMessage = document.getElementById("alertMessage");

// Sample security logs using reserved example IP addresses
const sampleLogs = `
2026-12-04 09:00:00 SUCCESSFUL_LOGIN IP=192.0.2.10 USER=student
2026-12-04 09:05:00 FAILED_LOGIN IP=192.0.2.20 USER=admin
2026-12-04 09:06:00 FAILED_LOGIN IP=192.0.2.20 USER=admin
2026-12-04 09:07:00 FAILED_LOGIN IP=192.0.2.20 USER=admin
2026-12-04 09:10:00 SUCCESSFUL_LOGIN IP=192.0.2.30 USER=student
2026-12-04 09:15:00 FAILED_LOGIN IP=192.0.2.40 USER=guest
`;

// Load sample logs
sampleBtn.addEventListener("click", () => {
    logInput.value = sampleLogs.trim();
});

// Analyze logs
analyzeBtn.addEventListener("click", () => {

    const lines = logInput.value
        .split("\n")
        .map(line => line.trim())
        .filter(line => line.length > 0);

    const ipCounts = {};
    let failedCount = 0;
    let alertCount = 0;

    resultsBody.innerHTML = "";

    if (lines.length === 0) {
        alertMessage.textContent = "Please enter or load sample logs first.";
        return;
    }

    lines.forEach(line => {

        const isFailed = /failed|failure|invalid password|authentication failed/i.test(line);
        const isSuccess = /successful|success|login accepted/i.test(line);

        const ipMatch = line.match(/\b(?:\d{1,3}\.){3}\d{1,3}\b/);
        const ip = ipMatch ? ipMatch[0] : "Unknown";

        if (isFailed) {
            failedCount++;
            ipCounts[ip] = (ipCounts[ip] || 0) + 1;
        }

        const row = document.createElement("tr");
        const logCell = document.createElement("td");
        const resultCell = document.createElement("td");
        const severityCell = document.createElement("td");

        logCell.textContent = line;

        if (isFailed) {
            resultCell.textContent = "Failed Login";
            severityCell.textContent = "Warning";
            severityCell.style.color = "#f87171";
        } else if (isSuccess) {
            resultCell.textContent = "Successful Login";
            severityCell.textContent = "Normal";
            severityCell.style.color = "#4ade80";
        } else {
            resultCell.textContent = "Unclassified";
            severityCell.textContent = "Review";
            severityCell.style.color = "#fbbf24";
        }

        row.append(logCell, resultCell, severityCell);
        resultsBody.appendChild(row);
    });

    // Detect IPs with 3 or more failed logins
    const suspiciousList = Object.entries(ipCounts)
        .filter(([ip, count]) => ip !== "Unknown" && count >= 3);

    alertCount = suspiciousList.length;

    totalLogs.textContent = lines.length;
    failedLogins.textContent = failedCount;
    suspiciousIPs.textContent = suspiciousList.length;
    securityAlerts.textContent = alertCount;

    if (suspiciousList.length > 0) {
        alertMessage.textContent =
            "WARNING: Repeated failed login attempts detected from: " +
            suspiciousList.map(([ip, count]) => ip + " (" + count + " attempts)").join(", ");
        alertMessage.style.color = "#f87171";
    } else {
        alertMessage.textContent =
            "Analysis completed. No repeated failed login pattern detected.";
        alertMessage.style.color = "#4ade80";
    }
});

// Clear logs and results
clearBtn.addEventListener("click", () => {

    logInput.value = "";

    totalLogs.textContent = "0";
    failedLogins.textContent = "0";
    suspiciousIPs.textContent = "0";
    securityAlerts.textContent = "0";

    resultsBody.innerHTML =
        '<tr><td colspan="3">No results available.</td></tr>';

    alertMessage.textContent = "Results cleared. Load logs to begin.";
    alertMessage.style.color = "#cbd5e1";
});
