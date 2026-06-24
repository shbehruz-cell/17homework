function engKopTakror(arr){
    elements = new Map()
    for (let i of arr){
        if(elements.has(i)){
            elements.set(i,elements.get(i)+1)
        }else{
            elements.set(i,1)
        }
    }
    for(let [key,value] of elements){
        maxN = 0
        maxNumber = 0
        if(value>maxNumber){
            maxN = key
            maxNumber = value
        }
    }
    console.log(`eng kop uchragan son ${maxN}     - ${maxNumber} marotaba`)
}
engKopTakror([4, 4, 5, 5, 5])
