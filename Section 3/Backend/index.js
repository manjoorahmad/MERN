const express = require('express');
const UserRouter = require('./routers/userRouters');
const ProductRouter = require('./routers/productRouters');
require('./connection')

const app = express();

const port = 5000;

// middleware
app.use(express.json());
app.use('/user', UserRouter);
app.use('/product', ProductRouter);

app.get('/', (req, res) => {
    res.send('response from express');
});

// endpoint or route
// /add
app.get('/add', (req, res) => {
    res.send('response from add');
});

// getall
// update
// delete

// Get - Getall

app.get('/getall', (req, res) => {
    res.send('response from getall');
});

// Put - Update

app.get('/update', (req, res) => {
    res.send('response from update');
});

// Delete - Delete

app.get('/delete', (req, res) => {
    res.send('response from delete');
});


app.listen(port, () => {
    console.log('server started');
});