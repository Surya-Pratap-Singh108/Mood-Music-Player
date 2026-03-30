const mongoose=require('mongoose');

const songSchema=new mongoose.Schema({
    url:{
        type:String,
        require:true,
    },
    postUrl:{
        type:String,
        require:true,
    },
    title:{
        type:String,
        require:true,
    },
    mood:{
        type:String,
        enum:{
            values:['sad','happy','surprised'],
            message:"This is enum"
        }
    }


})

const songModel=mongoose.model("songs",songSchema)
module.exports=songModel