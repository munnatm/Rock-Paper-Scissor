const rock= document.getElementById('rock');
const paper= document.getElementById('paper');
const scissor= document.getElementById('scissor');
const final=document.getElementById('res');

rock.addEventListener('click', function(){
    const randomNumber = Math.random();
    let computerMove='';
    
    if(randomNumber >=0 && randomNumber<1/3){
        computerMove="Rock";  
    }
    else if(randomNumber >=1/3 && randomNumber<2/3){
        computerMove="Paper";  
    }
    else if(randomNumber >=2/3 && randomNumber<1){
        computerMove="Scissor";  
    }
    console.log(computerMove);

    let result='';
    if(computerMove === 'Rock') {
        result="Tie...";
    }
    else if(computerMove === 'Paper') {
        result="You Lose...";
    }
    else if(computerMove === 'Scissor') {
        result="You win...";
    }
    
    //alert(`You picked Rock. Computer picked ${computerMove}. Result ${result}`);
    final.innerHTML=(`You picked <b>Rock</b>.<br>Computer picked <b>${computerMove}</b>.<br>Result= <b>${result}</b>`);
    //console.log(result);


})
paper.addEventListener('click', function(){
     const randomNumber = Math.random();
    let computerMove='';
    
    if(randomNumber >=0 && randomNumber<1/3){
        computerMove="Rock";  
    }
    else if(randomNumber >=1/3 && randomNumber<2/3){
        computerMove="Paper";  
    }
    else if(randomNumber >=2/3 && randomNumber<1){
        computerMove="Scissor";  
    }
    console.log(computerMove);

    let result='';
    if(computerMove === 'Paper') {
        result="Tie...";
    }
    else if(computerMove === 'Scissor') {
        result="You Lose...";
    }
    else if(computerMove === 'Rock') {
        result="You win...";
    }
    //console.log(result);
    //alert(`You picked Paper. Computer picked ${computerMove}. Result ${result}`);
    final.innerHTML=(`You picked <b>Paper</b>.<br>Computer picked <b>${computerMove}</b>.<br>Result= <b>${result}</b>`);
})
scissor.addEventListener('click', function(){
     const randomNumber = Math.random();
    let computerMove='';
    
    if(randomNumber >=0 && randomNumber<1/3){
        computerMove="Rock";  
    }
    else if(randomNumber >=1/3 && randomNumber<2/3){
        computerMove="Paper";  
    }
    else if(randomNumber >=2/3 && randomNumber<1){
        computerMove="Scissor";  
    }
    console.log(computerMove);

    let result='';
    if(computerMove === 'Scissor') {
        result="Tie...";
    }
    else if(computerMove === 'Rock') {
        result="You Lose...";
    }
    else if(computerMove === 'Paper') {
        result="You win...";
    }
    //console.log(result);
    //alert(`You picked scissor. Computer picked ${computerMove}. Result ${result}`);
    final.innerHTML=(`You picked <b>Scissor</b>.<br>Computer picked <b>${computerMove}</b>.<br>Result= <b>${result}</b>`);
})