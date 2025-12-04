function showCountdown() {
    document.getElementById("page1").classList.add("hidden");
    document.getElementById("countdownPage").classList.remove("hidden");

    let count = 3;
    let timer = document.getElementById("timer");

    let interval = setInterval(() => {
        count--;
        timer.textContent = count;

        if (count === 0) {
            clearInterval(interval);
            document.getElementById("countdownPage").classList.add("hidden");
            document.getElementById("message1").classList.remove("hidden");
        }
    }, 1000);
}

function nextPage(hide, show) {
    document.getElementById(hide).classList.add("hidden");
    document.getElementById(show).classList.remove("hidden");
}
