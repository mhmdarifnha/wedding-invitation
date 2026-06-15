const toTopBtn = document.getElementById("to-top");

window.addEventListener("scroll", () => {
    if (window.scrollY > 500) {
        toTopBtn?.classList.remove("hidden");
    } else {
        toTopBtn?.classList.add("hidden");
    }
});

toTopBtn?.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth",
    });
});

function copyAccount(elementId) {
    const text =
        document.getElementById(elementId).innerText;

    navigator.clipboard
        .writeText(text)
        .then(() => {
            alert("Nomor rekening berhasil disalin!");
        })
        .catch((err) => {
            console.error(err);
        });
}

function createLeaves() {
    const container =
        document.getElementById("leaf-container");

    const leafCount = 15;

    const leafSVG = `
  <svg viewBox="0 0 24 24"
       class="w-full h-full fill-matcha/30">
    <path d="M21,21C21,21 14.2,21 9,15.8C3.8,10.6 3,3 3,3C3,3 10.6,3.8 15.8,9C21,14.2 21,21 21,21M13,11C13,11 10.5,8.5 8,8C5.5,7.5 4,8 4,8C4,8 4.5,9.5 5,12C5.5,14.5 8,17 8,17L13,11Z"/>
  </svg>
  `;

    for (let i = 0; i < leafCount; i++) {
        const leaf = document.createElement("div");

        leaf.className = "leaf";

        leaf.innerHTML = leafSVG;

        const size =
            Math.random() * 16 + 12;

        leaf.style.width = `${size}px`;
        leaf.style.height = `${size}px`;

        leaf.style.left =
            `${Math.random() * 100}vw`;

        leaf.style.animationDelay =
            `${Math.random() * 10}s`;

        leaf.style.animationDuration =
            `${Math.random() * 8 + 6}s`;

        container.appendChild(leaf);
    }
}