console.log('handler.js added')


document.getElementById('btn-change-text').addEventListener('click', function(){
    const heading = document.getElementById('heading');

    // console.log(heading);
    heading.innerText = 'Hello World!'
});



document.getElementById('update').addEventListener('click', function(){
    const input = document.getElementById('input').value;
    const para = document.getElementById('para');
    // console.log(input);
    para.innerText = input;
})