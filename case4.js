const a = isNaN(11);
// const a = isNaN(2-10);String can be converted to a number
console.log(a)
// What does isNaN() do?String can be converted to a number
// isNaN() checks whether a value is Not a Number.
// If the value can be converted to a number → it returns false
// If the value cannot be converted to a number → it returns true
// Explanation:'11' is a string, but JavaScript can convert it to a number

// '11' → 11

// 11 is a valid number

// var a = isNaN('11');
// var a = isNaN(2 - 10);
// console.log(a)



// const a = isNaN('11');
// console.log(a);
// const a = isNaN("11");
// console.log(a);
const result1 = isNaN('11');
const result2 = isNaN(2 - 10);
console.log(result1);
console.log(result2);

// let e = isNaN('11');
// console.log(e);
// e = isNaN(2 - 10); // ✔ allowed
// console.log(e);
// What NOT to do
// const a = isNaN('11');
// a = isNaN(2 - 10); // ❌ const cannot be reassigned
