function rollDice(sides) {
    return Math.floor(Math.random() * sides) + 1;
}

function updateResult(id, sides) {
    document.getElementById("result").innerText = "Resultado: " + rollDice(sides);
}
