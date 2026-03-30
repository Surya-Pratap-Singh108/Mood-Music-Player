const express=require('express');
const cookieParser=require('cookie-parser');

const cors=require('cors');

const app=express();

app.use(cors({
    credentials:true,
    origin:'http://localhost:5173'
}));
app.use(express.json());
app.use(cookieParser());

const authRouter = require('./routes/auth.routes');
const songRouter = require('./routes/song.routes');

app.use('/api/auth',authRouter);
app.use('/api/songs',songRouter);


module.exports=app;