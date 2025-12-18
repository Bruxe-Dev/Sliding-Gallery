let container = document.querySelector('.image-container');

let nextBtn = document.querySelector('#next');
let prevBtn = document.querySelector('#prev');

let x=0;
let timer ;

function updateGallery(){
    container.style.transform =`perspective(1000px) rotateY(${x}deg)`;
    timer = setTimeout(() => {
        x = x -45;
        updateGallery();
    }, 3000);
}

nextBtn.addEventListener('click',function(){
    x = x - 45;
    clearTimeout(timer);
    updateGallery();
});

prevBtn.addEventListener('click',function(){
    x = x + 45;
    clearTimeout(timer);
    updateGallery();
});

updateGallery();