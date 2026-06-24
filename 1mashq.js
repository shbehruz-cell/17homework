function tubmi(son){
    if(son <= 1 || (son > 2 && son % 2 === 0) || Array.from({length: Math.floor(Math.sqrt(son)) - 2}, (_, i) => i + 3).some(i => son % i === 0)){
        return false
    }
    return true
}

console.log(tubmi(7))