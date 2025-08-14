console.log('----- TIP CALCULATOR');


 const calcTip = function (bill){
        const tip = bill >= 50 && bill <= 300 ? bill * 0.15 : bill * 0.2;
    return tip;
}

console.log(calcTip (20));

const bills = [ 125, 555, 44];
const tips = [calcTip (bills[0]), calcTip (bills[1]) , calcTip (bills[2])];
const totals = [ tips[0] + bills [0], tips[1] + bills[1], tips[2] + bills[2]];
console.log(`The bill is ${bills} and the tip is ${tips} and the total is ${totals}`);

