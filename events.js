// console.log('button click');

const clickBtn = document.getElementById('clickBtn');

const message = document.getElementById('message');

clickBtn.addEventListener('click', function() {
    alert('click btn successfull');
    message.innerText = 'I am Salauddin!'
})