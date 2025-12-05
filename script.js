let mark1 = prompt("please enter your 1 mark");
let mark2 = prompt("please enter your 2 mark");
let mark3 = prompt("please enter your 3 mark");
let mark4 = prompt("please enter your 4 mark");
let mark5 = prompt("please enter your 5 mark");

let totalMark = Number(mark1) + Number(mark2) + Number(mark3) + Number(mark4) + Number(mark5);

let averageMark = totalMark / 5;

if (averageMark >= 90) {
    alert(` ${totalMark} is your total mark,\n ${averageMark}% is your average  \n A is your grade` );
} else if (averageMark >= 80) {
    alert(` ${totalMark} is your total mark,\n ${averageMark}% is your average  \n B is your grade` );

} else if (averageMark >= 70) {
    alert(` ${totalMark} is your total mark,\n ${averageMark}% is your average  \n C is your grade` );

} else if (averageMark >= 60) {
   alert(` ${totalMark} is your total mark,\n ${averageMark}% is your average  \n D is your grade` );
    

} else if (averageMark >= 50) {
alert(` ${totalMark} is your total mark,\n ${averageMark}% is your average  \n E is your grade` );

} else  {
alert(` ${totalMark} is your total mark,\n ${averageMark}% is your average   \n F is your grade` );

}

// console.log(averageMark +"%");