// <span id="counter-value">0</span>
// display current counter value
//  Js will interact with this ele to dynamically change its value
// use id to find the particular ele

// <button id="increment-btn" class="btn increment"> + </button> 
// this btn inc counter
// js use this id identify the inc button

// <button id="decrement-btn" class="btn decrement"> − </button>
// this btn will dec counter
// its id is decrement-btn

// document.querySelector() selects an html ele
// let/const -> store info
// textContent -> change the text displayed in html
// addEventListener() -> detect user interactions like clicks

const counter = document.querySelector('#counter-value');
const incBtn = document.querySelector('#increment-btn');
const decBtn = document.querySelector('#decrement-btn');
const resetBtn = document.querySelector('#reset-btn');

let count = 0;
counter.textContent = `${count}`;

// element.addEventListener("event", function);

incBtn.addEventListener("click", () => {
    count++;
    if(count > 0){
        counter.style.color = "green";
    }
    counter.textContent = `${count}`;
});

decBtn.addEventListener("click", () => {
    if(count > 0) count--; // if count reaches 0, not aallowed to go -ve
    if(count == 0)  counter.style.color = "blue";
    counter.textContent = `${count}`;
});

resetBtn.addEventListener("click", () => {
    count = 0;
    counter.style.color = "blue";
    counter.textContent = `${count}`;
});

