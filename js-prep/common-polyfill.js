function debounce(fn, dealy){
    let timer;
    return function(...args){
        clearTimeout(timer);
        timer = setTimeout(()=> fn.apply(this,...args), delay)
    }
}

function throttle(fn, dealy){
    let last = 0;
    let lastResult = null;
    return function(...args){
        let now = Date.now();
        if(now - last > dealy){
            lastResult = fn.apply(this,args)
            last = now
        }
        return lastResult
    }
}

// const throttledLog = throttle(console.log, 1000);
// let logData = throttledLog("A"); // prints A
// logData = throttledLog("B"); // ignored
// console.log("LOG-DATA",logData)
// logData = throttledLog("C"); // ignored (within 1s)
// console.log("LOG-DATA",logData)
const throttledAdd = throttle((a, b) => a + b, 1000);
let sum = throttledAdd(1, 2); // 3
console.log("SUM", sum)
sum = throttledAdd(5, 6); // 3 (throttled, returns lastResult)
console.log("SUM", sum)