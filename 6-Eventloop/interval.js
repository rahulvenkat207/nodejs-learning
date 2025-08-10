let count = 0;

const intervalId = setInterval(() => {
  console.log(`Count is ${++count}`);

  if (count === 5) {
    clearInterval(intervalId); 
    console.log("Stopped interval");
  }
}, 1000);
