function showHide() {
    var box = document.getElementById("intro");
    if (box.style.display === "none") {
        box.style.display = "block";
    } else {
        box.style.display = "none";
    }
}

function showName() {
    document.getElementById("myName").style.display = "block";
}

function changeColor() {
    document.body.style.backgroundColor = "#ffe6ff";
}