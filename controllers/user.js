const Users = require('../models/users')
const {v4 : uuidv4 } = require('uuid');
const {setUser} = require('../service/auth');





const handleUserSignUp = async (req, res) => {
   const {name,email,password} = req.body;
    await Users.create({
        name,
        email,
        password
    });
    return res.redirect('/login');
}

const handleUserLogin = async (req,res) =>{
    const {email,password} = req.body;
    const user = await Users.findOne({email,password});
    if(!user){
        return res.status.json({status :"Invlaid email or password"});
    }
    const sessionId = uuidv4();
    setUser(sessionId,user);
    res.cookie("uuid",sessionId);
    console.log("check this function");
    return res.redirect('home');
}




module.exports={
    handleUserSignUp,
    handleUserLogin,
}