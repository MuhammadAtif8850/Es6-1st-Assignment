document.write("<h1>" + "Question 1" + "</h1>") 
let firstName = "Muhammad"
let lastNme = "Atif"
let age = 24;
let occu = "softwear developer"
let email = "atifalibhatti127@gmial.com"
let phone = "03084708850";
let inst = "Jawab Pakistan";
let edu = "Graduate";

document.write(`My personal BioDate <br>${firstName} ${lastNme}<br>${age}<br>${occu}<br>${email}<br>${phone}<br>${inst}<br>${edu}`)


document.write("<hr>")
document.write("<h1>" + "Question 2" + "</h1>") 
let sindhi = 99;
let urdu = 60;
let eng = 78;
let math = 89;
let comp = 80;

const totalMark = 500;

let obtMark = sindhi + urdu + eng + math +comp;

let percentage = (obtMark/totalMark) * 100

let grade;

grade = percentage >= 80 ? "A+": 
percentage >= 70 ? "A":
percentage >= 60 ? "B":
percentage >= 50 ? "C":
percentage >= 40 ? "D":
 "fail"

document.write
(`Sindhi:${sindhi}<br>Urdu:${urdu}<br>Eng:${eng}<br>Math:${math}<br>Computer:${comp} <hr> <p> <b>Total Mark</b>${totalMark}</p> <br><p> <b>Obtained Mark</b>${obtMark}</p> <br> <p><b>Precentage</b>${percentage}</p> <br> <p> <b>Grade</b>${grade}`)


document.write("<hr>")

document.write("<h1>" + "Question 3" + "</h1>") 
var a = "atif"
document.write(a)
document.write("<br>" + "<br>")

var a = 10;
document.write(a)

document.write("<br>" + "<br>")

let b = "Atif"
b = "bhatti"
document.write(b)

document.write("<br>" + "<br>")
// Identifier 'b' has already been declared
// var b = 20;
// document.write(b)


document.write("<br>" + "<br>")

const x = "Atif";
document.write(x)


//  Assignment to constant variable
x = 17;
document.write(x)


// Hoisting
// const x = 1;
{
  console.log(x); 
  const x = 2;
}

// var x; // Declare x
// x = 5; // Assign 5 to x