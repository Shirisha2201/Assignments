function createCounter(){
    let count = 0;
    return {
        increment: function(){
            count++;
            console.log("Count:", count);
        },
        decrement: function(){
            count--;
            console.log("Count:", count);
        },
        getCount: function(){
            console.log("Current count:", count);
            return count;
        }
    };
}
const counter1 = createCounter();
counter1.increment();
counter1.increment();
counter1.decrement();
counter1.getCount();
