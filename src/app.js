
function generateRandomCard() {
    const carta = document.getElementById("card-container");

    const valor = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
    const palo = [
        { icon: "♦", color: "red" },
        { icon: "♥", color: "red" },
        { icon: "♠", color: "black" },
        { icon: "♣", color: "black" }
    ];

    const Vrandom = valor[Math.floor(Math.random() * valor.length)];
    const Prandom = palo[Math.floor(Math.random() * palo.length)];

    carta.innerHTML = `
            <div class="${Prandom.color}">${Prandom.icon}</div>
                    <div class="number ${Prandom.color}">${Vrandom}</div>
                            <div class="bottom ${Prandom.color}">${Prandom.icon}</div>
                                `;
}

document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("boton");
    if (btn) {
        btn.onclick = generateRandomCard;
    }
    generateRandomCard();
});

document