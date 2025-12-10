const express =require('express');
const router = require('../routes/users');
const {getUser} = require('../service/auth')
const cookieParser = require('cookie-parser');
const {staticeRouter} = require('../routes/staticUser')






const restrictedToLoggedInUserOnly =(req, res,next)=>{
    const userId = req.cookies.uuid;
    console.log(userId);
    if(!userId) return res.redirect("/login");
    const user = getUser(userId);
    console.log(user);
    if(!user) return res.redirect('/login');
    req.user = user;
    next();
}




const middleware =(app) =>{
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());
app.set('view engine','ejs')  
app.use('/api',router);
app.use('/',staticeRouter);
app.use('/user',restrictedToLoggedInUserOnly,staticeRouter);

}

module.exports = middleware;