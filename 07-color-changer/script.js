// <button class="color-btn" data-color="red">Red</button>
// - class="color-btn" identifies the group of color buttons.
// - data-color="red" stores the color associated with this button.
// - Red is the text displayed inside the button.

const heading = document.querySelector('#heading');
const colorButtons = document.querySelectorAll('.color-btn');

colorButtons[0].addEventListener("click", (event) => {
    const selectedColor = event.target.dataset.color;
    document.body.style.backgroundColor = selectedColor;
});