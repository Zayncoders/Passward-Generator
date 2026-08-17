let generateBtn = document.getElementById('generate-btn');
let passwardDisplay = document.getElementById('passward_display');
let rangeSlider = document.getElementById('range-slider');
let rangeCounter = document.getElementById('range-counter');
let upperCase = document.getElementById('upperCase');
let lowerCase = document.getElementById('LowerCase');
let symbol = document.getElementById('Symbols');
let number = document.getElementById('Numbers');
let error = document.getElementById('error');
let copyBtnMessage = document.getElementById('copy-btn-message');
let copyBtn = document.getElementById('copy-btn');


const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const lowercase = "abcdefghijklmnopqrstuvwxyz";

const numbers = "0123456789";

const symbols = "!@#$%^&*()_+-=[]{}|;:,.<>?";


rangeSlider.addEventListener('input', () => {
    rangeCounter.innerHTML = rangeSlider.value;
});

copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(passwardDisplay.textContent)
    copyBtn.classList.add('fa-solid')
    copyBtnMessage.classList.add('show')

    setTimeout(() => {
        copyBtnMessage.classList.remove('show')
        copyBtn.classList.remove('fa-solid')
    }, 2000);
})

function passwardGenerator() {

    let passward = '';

    let characters = ''

    if (upperCase.checked) {
        characters += uppercase
    }

    if (lowerCase.checked) {
        characters += lowercase
    }

    if (symbol.checked) {
        characters += symbols
    }

    if (number.checked) {
        characters += numbers
    }

    if (characters.length == 0) {
        error.classList.add('add');
        return
    }

    if (characters.length > 0) {
        error.classList.remove('add')
    }

    let sliderValue = rangeSlider.value;

    for (let i = 0; i < sliderValue; i++) {
        let rndm = Math.floor(Math.random() * characters.length);
        passward += characters[rndm]
    };

    passwardDisplay.textContent = passward;

};



generateBtn.addEventListener('click', passwardGenerator);






