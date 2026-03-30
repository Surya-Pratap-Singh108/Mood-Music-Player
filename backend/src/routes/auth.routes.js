const express=require('express');
const { registerController, loginController,getmeController,logoutController } = require('../controllers/auth.controllers');
const identifyUser = require('../middleware/auth.middleware');


const router=express.Router();



router.post('/register',registerController);



router.post('/login',loginController);



router.get('/getme',identifyUser,getmeController);


router.post('/logout',identifyUser,logoutController);







module.exports=router;