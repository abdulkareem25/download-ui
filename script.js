let grow = 0;
const innerEl = document.querySelector('.inner');
const percentageEl = document.getElementById('percentage');
const btn = document.getElementById('downloadBtn');

btn.addEventListener('click', () => {

    btn.style.pointerEvents = 'none';

    const num = 25 + (Math.floor(Math.random() * 25));
    console.log("Your file will download in ", num / 10, " seconds");

    const int = setInterval(() => {
        grow++
        innerEl.style.width = grow + "%";
        percentageEl.textContent = grow + "%";
        btn.textContent = "Downloading...";
    }, num);

    setTimeout(() => {
        clearInterval(int);
        btn.style.opacity = 0.7;
        btn.textContent = "Downloaded"
    }, num * 100);
});