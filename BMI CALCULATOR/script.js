console.log('----- BMI Calculator');

const massHeight = function (heigh, mass){
    console.log(mass, heigh);
    return mass/ heigh ** 2;
}


const markBMI = massHeight(1.69, 78);
const johnBMI = massHeight (1.95, 92)

const markHigherBMI = markBMI > johnBMI;

if (markBMI > johnBMI){
    console.log(` Mark's BMI (${markBMI}) is higher than John's (${johnBMI})`)
}
else {
    console.log(` John's BMI (${johnBMI}) is higher than Marks's BMI (${markBMI})`)
}


console.log(`Mark Bmi is ${markBMI}, and John BMI is ${johnBMI}, is ${markHigherBMI} that Mark BMI is higher than John BMI`);