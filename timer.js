let counter = 0;
const interval = setInterval(() => {
    console.log('Running...'); 
    counter += 2; 

    if (counter >= 10) {
        clearInterval(interval);
        console.log('Timer stopped.');
    }
}, 2000);