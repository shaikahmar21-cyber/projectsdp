function calcbmi(){
    const weightin=parseFloat(document.getElementById("inn1").value);
    const heightin=parseFloat(document.getElementById("inn2").value);
     const result=document.getElementById("res");
    if(isNaN(heightin) || isNaN(weightin) ||heightin<=0 || weightin<=0){
         result.innerHTML=`Enter properly`;
         return;
    }
    else{

    const bmi=weightin/((heightin/100)*(heightin/100));
    result.innerHTML=`Your BMI: ${bmi}`;
    }
}3
function jalal(color){
        document.getElementById("container").style.backgroundColor=color;
        document.getElementById("btn1").style.backgroundColor=color;
    }