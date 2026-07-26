const LOW_STOCK_THRESHOLD = 50;
function checkLowStock(inventory) {
    return inventory.filter(item => item.Quantity < LOW_STOCK_THRESHOLD);
}
module.exports = { checkLowStock };