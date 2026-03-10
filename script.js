let isSystemActive = true;

function toggleIsolator() {
    const isolatorBtn = document.getElementById('isolator-btn');
    const voltDisplay = document.getElementById('volt-val');
    const batteryFill = document.getElementById('fill');
    const statusText = document.getElementById('status-msg');

    isSystemActive = !isSystemActive;

    if (!isSystemActive) {
        // EMERGENCY CUTOFF STATE
        isolatorBtn.classList.add('active-danger');
        isolatorBtn.innerText = "SYSTEM OFFLINE";
        voltDisplay.innerText = "0.0V";
        batteryFill.style.background = "linear-gradient(90deg, #ff3131, #8b0000)";
        batteryFill.style.boxShadow = "0 0 20px #ff3131";
        statusText.innerText = "WARNING: Isolator Disconnected";
        statusText.style.color = "#ff3131";
    } else {
        // NORMAL OPERATING STATE
        isolatorBtn.classList.remove('active-danger');
        isolatorBtn.innerText = "ISOLATOR: ON";
        voltDisplay.innerText = "12.6V";
        batteryFill.style.background = "linear-gradient(90deg, #00f2ff, #39ff14)";
        batteryFill.style.boxShadow = "0 0 15px rgba(0, 242, 255, 0.4)";
        statusText.innerText = "System Healthy: Monitoring Cells";
        statusText.style.color = "#8892b0";
    }
}