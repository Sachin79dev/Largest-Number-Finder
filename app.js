let a = Number(prompt("Enter a number"));
let b = Number(prompt("Enter a number"));
let c = Number(prompt("Enter a number"));


if (a>b && a>c) {
    console.log(`${a} is greater from all.`);
}else if (b>a && b>c){
    console.log(`${b} is greater from all.`);
}else if (c>a && c>b){
    console.log(`${c} is greater from all.`);
}