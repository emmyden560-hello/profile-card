const timeelement = document.getElementById("user-time");

function timeupdate() {
    timeelement.textContent = Date.now();
}

timeupdate();

setInterval(timeupdate, 1000)