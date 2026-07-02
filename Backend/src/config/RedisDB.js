const { createClient } = require('redis');

const client = createClient({
    username: 'default',
    password: 'eAtdl3LRlLvYZyP9uiYjqhwnGGQUk1D0',
    socket: {
        host: 'redis-18095.c274.us-east-1-3.ec2.cloud.redislabs.com',
        port: 18095
    },
    

},
console.log("Connected to Redis !!")
);

module.exports=client;



