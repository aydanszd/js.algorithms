// N uzunluqda Fibonacci array yaradın//
function fibonacci(n) {
    let fib = [];

    for (let i = 0; i < n; i++) {
        if (i === 0) {
            fib.push(0);
        }
        if (i === 1) {
            fib.push(1);
        }
        if (i > 1) {
            let prev1 = fib[i - 1];
            let prev2 = fib[i - 2];
            let newfibo = prev1 + prev2;
            fib.push(newfibo);
        }
    }
    return fib;
}