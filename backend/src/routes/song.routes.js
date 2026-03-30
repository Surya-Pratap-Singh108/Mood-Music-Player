const express=require('express');
const upload=require('../middleware/song.middleware')
const {uploadSongController, findSongController}=require('../controllers/song.controllers')
const router=express.Router();

router.post('/',upload.single('song'),uploadSongController);

router.get('/',findSongController);

module.exports=router;