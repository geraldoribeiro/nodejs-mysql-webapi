require ("dotenv").config();

const express = require ("express");

const app = express();

app.listen(process.env.PORT, () => {
    console.log("App is running!!!");
    console.log("https://www.youtube.com/watch?v=iA0wZehe82w ");
});

