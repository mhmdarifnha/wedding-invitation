const RSVP_API = "https://script.google.com/macros/s/AKfycbwuIoafTLxXIbe_EGK1MkVJYjqCTn2CNFMzlwxXNb9gw1PSmuAkeyk1vL_62BxK7Q/exec";

const rsvpForm = document.getElementById("rsvp-form");

function getDeviceInfo() {
    const ua = navigator.userAgent;

    let os = "Unknown";
    let browser = "Unknown";

    if (/Windows/i.test(ua)) os = "Windows";
    else if (/Android/i.test(ua)) os = "Android";
    else if (/iPhone|iPad/i.test(ua)) os = "iOS";
    else if (/Mac/i.test(ua)) os = "MacOS";

    if (/Chrome/i.test(ua)) browser = "Chrome";
    else if (/Firefox/i.test(ua)) browser = "Firefox";
    else if (/Safari/i.test(ua)) browser = "Safari";

    return `${os} - ${browser}`;
}

rsvpForm?.addEventListener("submit", async function (e) {
    e.preventDefault();

    const submitButton = this.querySelector(
        'button[type="submit"]'
    );

    const name = document
        .getElementById("rsvp-name")
        .value
        .trim();

    const status = document
        .getElementById("rsvp-status")
        .value;

    const guestsInput =
        document.getElementById("rsvp-guests");

    const guests = guestsInput
        ? guestsInput.value
        : "1";

    const msg = document
        .getElementById("rsvp-message")
        .value
        .trim();

    if (!name) {
        alert("Nama wajib diisi");
        return;
    }

    try {
        if (submitButton) {
            submitButton.disabled = true;
            submitButton.innerText = "Mengirim...";
        }

        await fetch(RSVP_API, {
            method: "POST",
            mode: "no-cors",
            body: JSON.stringify({
                name,
                status,
                guests,
                message: msg
            })
        });

        const newWish = document.createElement("div");

        const badgeColor =
            status === "Hadir"
                ? "bg-matcha/10 text-matcha"
                : "bg-neutral-100 text-neutral-500";

        newWish.className =
            "bg-white p-4 rounded-xl shadow-sm border border-cream-dark transition duration-500 transform scale-95 opacity-0";

        newWish.innerHTML = `
      <div class="flex items-center gap-2 mb-2">
        <span class="font-semibold text-sm text-matcha-dark">
          ${name}
        </span>

        <span class="text-[10px] ${badgeColor} px-2 py-0.5 rounded-full font-medium">
          ${status}
        </span>
      </div>

      ${msg
                ? `
        <p class="text-xs text-neutral-600 italic">
          "${msg}"
        </p>
      `
                : ""
            }
    `;

        const container =
            document.getElementById("wishes-container");

        if (container) {
            container.prepend(newWish);

            setTimeout(() => {
                newWish.classList.remove(
                    "scale-95",
                    "opacity-0"
                );
            }, 100);
        }

        this.reset();

        alert("Terima kasih, RSVP berhasil dikirim!");

    } catch (error) {
        console.error(error);

        alert(
            "Gagal mengirim RSVP. Silakan coba lagi."
        );
    } finally {
        if (submitButton) {
            submitButton.disabled = false;
            submitButton.innerText =
                "Kirim Konfirmasi";
        }
    }
});

async function loadInvitation() {
    try {
        const response = await fetch("./data/invitation.json");
        invitationData = await response.json();

        updateContent();
    } catch (error) {
        console.error("Gagal memuat data undangan:", error);
    }
}

function updateContent() {
    const coupleNames = document.querySelectorAll(".couple-name");

    coupleNames.forEach((el) => {
        el.textContent =
            `${invitationData.groom} & ${invitationData.bride}`;
    });

    document.getElementById("short").textContent =
        invitationData.short;

    document.getElementById("akad-date").textContent =
        invitationData.akad.date;

    document.getElementById("akad-time").textContent =
        invitationData.akad.time;

    document.getElementById("akad-venue").textContent =
        invitationData.akad.venue;

    document.getElementById("akad-address").textContent =
        invitationData.akad.address;

    document.getElementById("akad-maps").href =
        invitationData.akad.maps;

    document.getElementById("resepsi-date").textContent =
        invitationData.resepsi.date;

    document.getElementById("resepsi-time").textContent =
        invitationData.resepsi.time;

    document.getElementById("resepsi-venue").textContent =
        invitationData.resepsi.venue;

    document.getElementById("resepsi-address").textContent =
        invitationData.resepsi.address;

    document.getElementById("resepsi-maps").href =
        invitationData.resepsi.maps;

    document.getElementById("account-number").textContent =
        invitationData.bank.number;

    document.getElementById("account-name").textContent =
        `a. n. ${invitationData.bank.name}`;
}

loadInvitation();

async function loadWishes() {
    try {

        const response =
            await fetch(RSVP_API);

        const wishes =
            await response.json();

        const container =
            document.getElementById(
                "wishes-container"
            );

        if (!container) return;

        container.innerHTML = "";

        wishes.reverse().slice(0, 20).forEach(wish => {

            const badgeColor =
                wish.status === "Hadir"
                    ? "bg-matcha/10 text-matcha"
                    : "bg-neutral-100 text-neutral-500";

            const card =
                document.createElement("div");

            card.className =
                "bg-white p-4 rounded-xl shadow-sm border border-cream-dark";

            card.innerHTML = `
        <div class="flex items-center gap-2 mb-2">

          <span class="font-semibold text-sm text-matcha-dark">
            ${wish.name}
          </span>

          <span class="text-[10px] ${badgeColor} px-2 py-0.5 rounded-full font-medium">
            ${wish.status}
          </span>

        </div>

        <p class="text-xs text-neutral-600 italic">
          "${wish.message || '-'}"
        </p>
      `;

            container.appendChild(card);

        });

    } catch (error) {

        console.error(
            "Gagal memuat ucapan:",
            error
        );

    }
}

loadWishes();