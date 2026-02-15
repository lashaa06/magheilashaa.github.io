const words = ["AI Solutions", "Machine Learning Models", "Data Analytics Systems"];
let i = 0;
let j = 0;
let currentWord = "";
let isDeleting = false;

function type() {
    currentWord = words[i];
    document.getElementById("typing").textContent =
        currentWord.substring(0, j);

    if (!isDeleting && j < currentWord.length) {
        j++;
        setTimeout(type, 100);
    } else if (isDeleting && j > 0) {
        j--;
        setTimeout(type, 50);
    } else {
        isDeleting = !isDeleting;
        if (!isDeleting) i = (i + 1) % words.length;
        setTimeout(type, 800);
    }
}

type();
