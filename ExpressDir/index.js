const express = require('express');
const app = express();

console.dir(app);

let port = 3000;

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

app.get('/', (req, res) => {
    res.send('hi am root');

    console.log('Request received at root path');
});
app.get('/youtube', (req, res) => {
    res.send('Hello from YouTube!');
    console.log('Request received at /youtube path');
});

// // app.use((req,res) => {
//     console.log(req);
//     console.log('request recived');
//     res.send('Hello from Express!');
// });