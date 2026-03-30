import { useContext } from "react";
import { getSong } from "../service/song.api";
import { SongContext } from "../song.context";

export  function useSong(){
    const context=useContext(SongContext);
    const {song,setsong,loading,setloading}=context;
    async function handleGetSong({mood}){
            setloading(true);
            const data=await getSong({mood});
            setsong(data.song);
            setloading(false);
    
        }
    return  ({loading,song,handleGetSong})
}