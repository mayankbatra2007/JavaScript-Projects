// bulb class
// wen js add bulb-on class
// the bulb becomes yellow
// classList.add()
// turn off
// classList.remove()

const bulb = document.querySelector('#bulb');
const onBtn = document.querySelector('#on-btn');
const offBtn = document.querySelector('#off-btn');
const statusText = document.querySelector('#status');

onBtn.addEventListener("click", () => {
    bulb.classList.add('bulb-on');
    statusText.textContent = 'Bulb is ON';
});
// classList works with the classes of an element, regardless of whether you selected that element using an ID or a class.

offBtn.addEventListener("click", () => {
    bulb.classList.remove('bulb-on');
    statusText.textContent = 'Bulb is OFF';
});

