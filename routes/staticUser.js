const express = require('express');
const staticeRouter = express.Router();



staticeRouter.get('/signup',(req,res)=>{
    return res.render('signup');
})

staticeRouter.get('/login',(req,res)=>{
    return res.render("login");
})

staticeRouter.get('/',(req,res)=>{
    return res.render('home');
})


module.exports ={
    staticeRouter
}
