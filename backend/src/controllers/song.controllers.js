const songModel=require('../models/song.model');
const id3=require('node-id3');
const {uploadFile}=require('../services/storage.service');

async function uploadSongController(req,res){
    const songBuffer=req.file.buffer;
    const {mood}=req.body;
   const tags= id3.read(songBuffer);
    // console.log(tags);
 const [songFile, posterFile] = await Promise.all([
        uploadFile({
            buffer: songBuffer,
            filename: tags.title + ".mp3",
            folder: "/cohort/modify/songs"
        }),

        uploadFile({
            buffer: tags.image.imageBuffer,
            filename: tags.title + ".jpg",
            folder: "/cohort/modify/posters"
        })
    ]);

    const song=await songModel.create({
          url:songFile.url,
        postUrl:posterFile.url,
        title:tags.title,
        mood,
    })
    res.status(201).json({
        message:'Image file uploaded',
        song,
    })
}
async function findSongController(req,res){
    const {mood}=req.query;

    const song=await songModel.findOne({
        mood
    });
     res.status(200).json({
        message:'Song file found successfully',
        song,
    })
}
module.exports={
    uploadSongController,
    findSongController,
}