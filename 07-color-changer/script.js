// <button class="color-btn" data-color="red">Red</button>
// - class="color-btn" identifies the group of color buttons.
// - data-color="red" stores the color associated with this button.
// - Red is the text displayed inside the button.

const heading = document.querySelector('#heading');
const colorButtons = document.querySelectorAll('.color-btn');

const selectedColorText = document.querySelector('#selected-color');

// colorButtons[0].addEventListener("click", (event) => {
//     const selectedColor = event.target.dataset.color;
//     document.body.style.backgroundColor = selectedColor;
//     selecetdColorText.textContent = selectedColor;
// });

// for each to iterate over all color btns
colorButtons.forEach((btn) => {
    btn.addEventListener(("click"), (event) => {
        const selectedColor = event.target.dataset.color;
        document.body.style.backgroundColor = selectedColor;
        selectedColorText.textContent = selectedColor;
    });
});

// IMP** -> dataset	Access custom HTML attributes

// reset btn
// background color set to default
// text also default
const resetBtn = document.querySelector('#reset-btn');
resetBtn.addEventListener(('click'), () => {
    document.body.style.backgroundColor = '#f4f4f4';
    selectedColorText.textContent = 'Default';
});