let str="  Welcome to Tech-World!  ";

console.log(str.length);
console.log(str[5]);
console.log(str.charAt(10));
console.log(str[str.length-5]);

// Case conversion
console.log(str.toUpperCase());
console.log(str.toLowerCase());

// Trimming whitespace
console.log(str.trim());
console.log(str.trimStart());
console.log(str.trimEnd());


// Searching
let search="SACHIN is a cricket player ";

console.log(search.includes("sachin"));
console.log(search.startsWith("SACHIN"));
console.log(search.endsWith("SACHIN"));

// Replacing

console.log(search.replace("cricket","indian cricket"));

// Splitting
let sub="HTML,CSS,JAVA";
let program=sub.split(",");
console.log(program);