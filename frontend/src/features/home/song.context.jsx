import { createContext, useState } from "react";

export const SongContext=createContext();


export function SongProvider({children}){
    const [song, setsong] = useState({
        "url": "https://ik.imagekit.io/surya2004/cohort/modify/songs/Calamity_MHIigPruq.mp3",
  "postUrl": "https://ik.imagekit.io/surya2004/cohort/modify/posters/Calamity_YUnaxwJ7f.jpg",
  "title": "Calamity",
  "mood": "happy",
    });
    const [loading, setloading] = useState(false);

    return(
        <SongContext.Provider
            value={{song,setsong,loading,setloading}}
        >
            {children}
        </SongContext.Provider>
    )

}
