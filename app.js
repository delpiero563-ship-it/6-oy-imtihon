let body = document.querySelector('.div1');

let bod = () => {
    body.style.background = 'black';
};

let bod2 = () => {
    body.style.background = 'red';
};

let bod3 = () => {
    let randomSon = Math.floor(Math.random() * 100);    
    let h1 = document.querySelector('h1');
    h1.textContent = randomSon;
};
