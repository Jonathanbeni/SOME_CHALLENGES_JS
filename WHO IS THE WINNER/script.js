console.log('----- Two Teams with java script');
 
const calcAverage = (a,b,c) => {
    return (a + b + c)/ 3;
}
const avgDolphins = calcAverage (85, 54, 41)
const avgKoalas = calcAverage (85, 54, 41);
console.log(avgDolphins, avgKoalas);


function checkWinner (avgDolphins, avgKoalas){
 if (avgDolphins >= 2* avgKoalas){
    return `Dolphins win (${avgDolphins} VS ${ avgKoalas})`
 } else if (avgKoalas  >= 2 * avgDolphins){
    return ` Koalas win (${avgKoalas} VS ${ avgDolphins})`
 }
    else {
        return `No team win !`
    }
}


console.log(checkWinner (avgDolphins, avgKoalas));
console.log(checkWinner ( 1200, 100));