function ekub(num1, num2) {
    let min = num1 < num2 ? num1 : num2;
    
    for (let i = min; i >= 1; i--) {
        if (num1 % i === 0 && num2 % i === 0) {
            return i;
        }
    }
}

console.log(ekub(24, 18)); 
console.log(ekub(10, 25)); 
