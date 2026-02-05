function validaateCallback(cb){
    if(typeof cb !== "function"){
        return TypeError("Callback must be of type function")
    }
}
Array.prototype.myMap = function(cb, thisArg){
    validaateCallback(cb);
    let result = []
    for(let i = 0; i < this.length; i++){
        if(i in this){
            result.push(cb.call(thisArg, this[i],i,this))
        }
    }
    return result;
}

Array.prototype.myFilter = function(cb, thisArg){
    validaateCallback(cb);
    let result = []
    for(let i = 0; i < this.length; i++){
        if(i in this){
            result.push(cb.call(thisArg, this[i],i , this))
        }
    }
}

Array.prototype.myReduce = function(cb, initial){
    validaateCallback(cb)
    if(this.length === 0 && initial === undefined){
        throw TypeError("Callback must be of t")
    }
    let acc = initial;
    let startIndex = 0;
    if(acc === undefined){
        acc = this[0]
        startIndex++;
    }

    for(let i= startIndex; i < this.length; i++){
        acc = cb(acc,this[i],i,this)
    }
    return acc;
}