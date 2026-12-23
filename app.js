
const express = require('express');
const cors=require('cors');
const indexRouter=require('./Routes/Router')
const app = express();

app.use(cors())
app.use(express.json());
app.use("/", indexRouter);

app.listen(3000, (err) => {
    if(err) {
        console.log("something went wrong")
    }
    {
    console.log("app is listening on 3000");
    }
})
