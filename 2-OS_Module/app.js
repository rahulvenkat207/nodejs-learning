const os = require('os');

//info about the current user;
const user = os.userInfo();
console.log(user);

console.log(os.uptime()," Seconds");

const systemInfo = {
    name : os.type(),
    release : os.release(),
    total_Memory : os.totalmem(),
    free_Memory : os.freemem(),

}

console.log(systemInfo);