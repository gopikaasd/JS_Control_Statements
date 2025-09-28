//do-while

let marks = [29, 14, 23, 11, 18];
let i = 0;

do{
  if (marks[i] > 20) {
        console.log("Passed");
    }
    else {
        console.log("Failed");
    }
    i++;
}

while(i < marks.length);
