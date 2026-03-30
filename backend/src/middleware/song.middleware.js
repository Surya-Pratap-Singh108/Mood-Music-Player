const multer=require('multer');
const storage=multer.memoryStorage();
const upload=multer({
    storage,
    limits:{
        fileSize:1024*1024*15, // 15MB
    },
})

module.exports=upload;