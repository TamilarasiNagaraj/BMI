function calculateBMI(){

    const height = document.getElementById("height").value / 100;
    const weight = document.getElementById("weight").value;

    const result = document.getElementById("result");
    const box = document.getElementById("resultBox");

    if(height === 0 || weight === ""){
        result.textContent = "Please enter valid values";
        box.style.background = "#ccc";
        return;
    }

    const bmi = (weight / (height * height)).toFixed(2);

    let category = "";

    if(bmi < 18.5){
        category = "Underweight";
        box.style.background = "#f1c40f";
    }
    else if(bmi < 25){
        category = "Normal";
        box.style.background = "#2ecc71";
    }
    else{
        category = "Overweight";
        box.style.background = "#e74c3c";
    }

    result.textContent = `BMI: ${bmi} (${category})`;
}

function resetBMI(){
    document.getElementById("height").value = "";
    document.getElementById("weight").value = "";
    document.getElementById("result").textContent = "Enter details";
    document.getElementById("resultBox").style.background = "#eee";
}
