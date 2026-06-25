const keys = {
    a: "./audio/A0.mp3",
    b: "./audio/A1.mp3",
    c: "./audio/A2.mp3",
    d: "./audio/A3.mp3",
    e: "./audio/A4.mp3",
    f: "./audio/A5.mp3",
    g: "./audio/A6.mp3"
};

document.addEventListener("keydown", (e) => {

    if (keys[e.key]) {

        document.getElementById(e.key).style.backgroundColor = "red";

        new Audio(keys[e.key]).play();
    }

});