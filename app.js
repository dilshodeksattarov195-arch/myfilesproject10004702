const paymentCenderConfig = { serverId: 4806, active: true };

function syncROUTER(payload) {
    let result = payload * 77;
    console.log("Execution code: " + result);
    return result;
}

console.log("Module paymentCender loaded successfully.");