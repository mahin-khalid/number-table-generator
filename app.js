let btn = document.getElementById('btn')

btn.addEventListener('click',()=>{
    let number = document.getElementById('number').value;
    let limit = document.getElementById('limit').value;

    for (let i=1; i<=limit; i++){
       document.writeln(number , "x", i , "=" , number*i , '<br>');
    }
})