let index=1;
function switchScreen(){
    document.querySelectorAll('.screen').forEach(element => {
        element.style.display= "none"
    });
    document.querySelectorAll('.screen')[index].style.display='flex'
    index+=1;
    console.log(index)
}

function final(){
    document.querySelectorAll('.screen').forEach(element => {
        element.style.display= "none"
    });
    document.querySelector('.screen-5').style.display="flex"
}

function replay(){
    document.querySelector('.screen-5').style.display="none"
    index = 0;
    switchScreen()
}