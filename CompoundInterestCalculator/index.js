//Compund Interest Calculator

function Calculate(){

    //gives access to the html elements
    const totalAmount = document.getElementById("totalAmount");
    const principalInput = document.getElementById("principal");
    const rateInput = document.getElementById("rate");
    const timeInput = document.getElementById("years");

    //use the value item to access the value defined within the html structure
    //for an extra precotion, cast these values to be numbers

    var principal = Number(principalInput.value);
    var years = Number(timeInput.value);    
    var rate = Number(rateInput.value/100);

    if(principal<0 || isNan(principal)){
         principal=0;
         principalInput.value=0;
    }
       
    if(rate<0 || isNan(rate)){
        rate=0;
        rateInput.value=0;
    }
        
    if(years<0 || isNan(years)){
        years=0;
        timeInput.value=0;
    }        

    //From the formula itself
    const result = principal*(Math.pow((1+rate/1), 1*years));

    totalAmount.textContent = result;

}