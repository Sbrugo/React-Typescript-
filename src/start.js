const { exec } = require('child_process');
const open = require('open');

const backend = exec('npm run start:api');
backend.stdout.on('data', (data) => console.log(data));
backend.stderr.on('data', (data) => console.error(data));

exec('npm run start:frontend');

open('http://localhost:5173');
