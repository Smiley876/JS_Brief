var i;
let text = "";
{
    let i = 0; //assign a value for i within the block
    while(i<10)
    {
        let randomNum = Math.floor(Math.random() * 10) + 1; //generate a random number between 1 and 10
        text += "The value inside the block is " + (i+1) +randomNum + "<br>";
        i++;
    }
    document.getElementById("resluts").innerHTML = text;  
}
document.getElementById("resluts").innerHTML += "The value outside the block is " + i; //i is not defined in this scope