
console.log('------------- CHALLENGES JAVASCRIPT -------------');
// console.log('----- Challenge One.');

// const massHeight = function (heigh, mass){
//     console.log(mass, heigh);
//     return mass/ heigh ** 2;
// }


// const markBMI = massHeight(1.69, 78);
// const johnBMI = massHeight (1.95, 92)

// const markHigherBMI = markBMI > johnBMI;

// console.log(`Mark Bmi is ${markBMI}, and John BMI is ${johnBMI},${markHigherBMI}`);

// console.log('----- Challenge Two.');

// if (markBMI > johnBMI){
//     console.log(` Mark's BMI (${markBMI}) is higher than John's (${johnBMI})`)
// }
// else {
//     console.log(` John's BMI (${johnBMI}) is higher than Marks's BMI (${markBMI})`)
// }

// console.log('----- Challenge Three.');

// const dolphins = [ 97,112 ,101];
// const koalas = [109, 95, 106];

// const calcAverage = function (array){
//     let sum = 0;
//     for ( let i = 0; i < array.length; i++){
//         sum += array[i];
//     }
//     console.log(sum);
    
//     return sum / array.length;
// }

// const scoreDolphins = calcAverage ( dolphins);
// const scoreKoalas = calcAverage ( koalas);

// // scoreDolphins > scoreKoalas ? console.log(`Dolphins wins!`) : console.log(`Koalas wins!`);

// if(scoreDolphins > scoreKoalas && scoreDolphins >= 100){
//     console.log(`Dolphins wins!`)
// }
// else if(scoreKoalas > scoreDolphins && scoreKoalas >= 100){
//     console.log(`Koalas wins !`)
// }
// else if (scoreDolphins === scoreKoalas && scoreDolphins >= 100 && scoreKoalas >= 100){
//     console.log(`Both teams wins !`)
// }
// else{
//     console.log(`No team wins!`)
// }

// console.log(scoreDolphins, scoreKoalas);

// console.log('----- Challenge four.');
// DONE AS ARRAYS
// const bill = [275, 40, 430];
// const tips = [];
// const calcTips = function (bill, tip){
//     bill >= 50 && bill <= 300 ? tip = bill * 0.15 : tip = bill * 0.2;
//     return tip;
// }

// for ( let i = 0; i < bill.length; i++){
 
//     tips.push(calcTips(bill[i]));
// }

// console.log(bill, tips)

// DONE IN NORMAL WAY

// const bill = 275;
// const tip = bill <= 300 && bill >= 50 ? bill * 0.15 : bill * 0.2;
// console.log(`The bills was ${bill}, the tip was ${tip}, and the total value ${bill + tip}`)




// console.log('------------- FUNDAMENTALS PART TWO-------------');
// console.log('----- Challenge One.');
 


// const calcAverage = (a,b,c) => {
//     return (a + b + c)/ 3;
// }
// const avgDolphins = calcAverage (85, 54, 41)
// const avgKoalas = calcAverage (85, 54, 41);
// console.log(avgDolphins, avgKoalas);


// function checkWinner (avgDolphins, avgKoalas){
//  if (avgDolphins >= 2* avgKoalas){
//     return `Dolphins win (${avgDolphins} VS ${ avgKoalas})`
//  } else if (avgKoalas  >= 2 * avgDolphins){
//     return ` Koalas win (${avgKoalas} VS ${ avgDolphins})`
//  }
//     else {
//         return `No team win !`
//     }
// }


// console.log(checkWinner (avgDolphins, avgKoalas));
// console.log(checkWinner ( 1200, 100));

// console.log('----- Challenge Two.');


//  const calcTip = function (bill){
//         const tip = bill >= 50 && bill <= 300 ? bill * 0.15 : bill * 0.2;
//     return tip;
// }

// console.log(calcTip (20));

// const bills = [ 125, 555, 44];
// const tips = [calcTip (bills[0]), calcTip (bills[1]) , calcTip (bills[2])];
// const totals = [ tips[0] + bills [0], tips[1] + bills[1], tips[2] + bills[2]];
// console.log(bills, tips, totals);


// console.log('----- Challenge Three.');

// const Mark = {
//     fullName : 'Mark Miller',
//     mass     : 78,
//     height   : 1.69,

//     calcBMI : function (mass, height){
//         return mass/ height ** 2;
//     }

// }

// const john = {
//     fullName : 'John Smith',
//     mass     : 92,
//     height   : 1.95,

//      calcBMI : function (mass, height){
//         return mass/ height ** 2;
//     }

// };
// const MarkBMI = Mark.calcBMI(Mark.mass, Mark.height)
// const johnBMI = john.calcBMI(john.mass, john.height);
// console.log( MarkBMI, johnBMI)

// MarkBMI >= johnBMI ? console.log(` ${Mark.fullName} (${MarkBMI}) is higher than ${john.fullName} (${johnBMI})`) 
// : console.log(`${john.fullName} (${johnBMI}) is higher than ${Mark.fullName} (${MarkBMI})`)

// console.log('----- Challenge four.');

// const bills = [22, 295, 176, 440, 37, 105, 10, 100, 86, 52];
// const tips = [];
// const totals = [];

// const calcTip = function (bill){
//             const tip = bill >= 50 && bill <= 300 ? bill * 0.15 : bill * 0.2;
//         return tip;
// }

// for ( let i = 0; i < bills.length; i++){
   
//     tips.push(calcTip(bills[i]));
//     totals.push(tips[i] + bills[i]);

// }
// console.log(bills, tips, totals);

// const calcAVERAGE = function (arr){
//         let sum = 0;
//     for (let i = 0; i < arr.length; i++){
//         sum += arr[i];
//     }
//     // console.log(sum);

//     return sum/ arr.length;
// }

// console.log(calcAVERAGE ([2,10,12]));
// console.log(calcAVERAGE (totals));
// console.log(calcAVERAGE (tips));






