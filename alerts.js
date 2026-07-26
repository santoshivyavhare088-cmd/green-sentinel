// Emergency Alert System Framework
const LOW_STOCK_THRESHOLD = 50;

function checkLowStock(inventory) {
    return inventory.filter(item => item.Quantity < LOW_STOCK_THRESHOLD);
}

function sendEmergencyAlert(hubId, item) {
    console.log(`CRITICAL ALERT: Hub ${hubId} is low on ${item}! Requesting resupply.`);
}

module.exports = { checkLowStock, sendEmergencyAlert };