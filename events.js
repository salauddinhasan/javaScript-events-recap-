// console.log('button click');

const clickBtn = document.getElementById('clickBtn');

const message = document.getElementById('message');

clickBtn.addEventListener('click', function() {
    alert('click btn successfull');
    message.innerText = 'I am Salauddin!'
})


// hover over the btn

const hoverBtn = document.getElementById('hover-btn');

hoverBtn.addEventListener('mouseover', function() { 
    hoverBtn.style.backgroundColor = 'orange';
    hoverBtn.innerText = 'You are hovering'
})


hoverBtn.addEventListener('mouseout', function() { 
    hoverBtn.style.backgroundColor = 'lightblue';
    hoverBtn.innerText = 'Hover Over Me'
})