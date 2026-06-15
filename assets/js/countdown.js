const targetDate = new Date(
    "Jun 21, 2026 08:00:00"
).getTime();

const countdownTimer = setInterval(() => {
    const now = new Date().getTime();

    const distance = targetDate - now;

    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) / 1000
    );

    document.getElementById("days").innerText =
        String(days).padStart(2, "0");

    document.getElementById("hours").innerText =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").innerText =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").innerText =
        String(seconds).padStart(2, "0");

    if (distance < 0) {
        clearInterval(countdownTimer);

        ["days", "hours", "minutes", "seconds"].forEach(
            (id) => {
                document.getElementById(id).innerText = "00";
            }
        );
    }
}, 1000);