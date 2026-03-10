let relayStatus = true;
let isCharging = false;

function toggleRelay() {
    relayStatus = !relayStatus;
    const btn = document.getElementById('relay-btn');
    const log = document.getElementById('log-text');

    if (relayStatus) {
        btn.innerText = "System: ON";
        btn.style.borderColor = "#38bdf8";
        log.innerText = "Relay closed. Powering load.";
    } else {
        btn.innerText = "System: OFF";
        btn.style.borderColor = "#ef4444";
        log.innerText = "EMERGENCY SHUTDOWN: Relay opened.";
    }
}

function toggleCharge() {
    isCharging = !isCharging;
    const btn = document.getElementById('charge-btn');
    const bar = document.getElementById('battery-bar');

    if (isCharging) {
        btn.innerText = "Status: Charging";
        bar.style.boxShadow = "0 0 15px #4ade80";
    } else {
        btn.innerText = "Status: Discharging";
        bar.style.boxShadow = "none";
    }
}