const dotenv = require('dotenv');
dotenv.config();
const connection = require('./db');
const express = require('express');
const app = express();
const PORT = 3001;

const middleware = require('./midddleware/app');

connection(process.env.DATABASE_URL);

middleware(app);
app.listen(PORT,()=>console.log("server is running !"));