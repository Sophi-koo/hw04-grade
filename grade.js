// grade.js - grade for a score from 0 to 100
const score = 87;
let grade;

if (score >= 91) {
  grade = "A";
} else if (score >= 81) {
    grade = "B";
} else if (score >= 71) {
    grade = "C";
} else if (score >= 61) {
    grade = "D";
} else if (score >= 51) {
    grade = "E";
} else {
    grade = "F";
}

const status = score >= 51 ? "passed" : "not passed";
console.log(grade, status);

switch (grade) {
  case "A":
    console.log("შესანიშნავი შედეგი");
    break;
  case "B":
    console.log("ძალიან კარგი შედეგი");
    break;
  case "C":
    console.log("კარგი შედეგი");
    break;
  case "D":
    console.log("დამაკმაყოფილებელი შედეგი");
    break;
  case "E":
    console.log("მინიმალური გამსვლელი შედეგი");
    break;
  case "F":
    console.log("ვერ გადალახა ზღვარი");
    break;
  default:
    console.log("შეფასება არ არის ცნობილი");
    break;
}