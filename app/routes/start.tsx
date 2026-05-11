import { useRef, useState } from "react";
import CustomDialog from "~/components/CustomDialog";
import CustomLiner from "~/components/CustomLiner";
import OneLiner from "~/components/OneLiner";
import ReactPlayer from 'react-player';
import MovingCustomDialog from "~/components/MovingCustomDialog";

const start = () => {
    const draggableRef = useRef<HTMLDivElement>(null);
      const [open, setOpen] = useState(false)
  return (
    <div className="flex flex-col min-h-screen gap-4 mt-10">
      <h1 className="text-3xl font-bold text-center">Suri Portfolio</h1>

      <OneLiner title="Welcome!" text="HI! I am Antonio Madrigal, you can call me Suring, and my friends call me Suri for short, welcome to my website I hope you enjoy it! it took me  a long and heavy fight against the procrastination demon to get to do this portfolio but I finally did, have a look around and don't forget to check out my projects!" />
      <OneLiner title="About this site" text="I will try to constantly update this and make it even more interactive in the future, for now it may be a little simple but I hope by the time you are here is a little more developed!, try touch buttons and explore it the way you like, also some dialogs can be dragged! for not specfic reason at all I just fount a react draggable library and it was fun to try it!" />
      <CustomLiner>
        <OneLiner title="Fun fact!" text="I am a huge fan of video games and I wanted to make this portfolio look like a video game menu, specifically thinking on void stranger, I think I couldn't get the vibe I was aiming for but I am happy with the result!. I hope you like it!" />
            <div className="flex flex-col items-center gap-4" >
                <p>This is a button btw, it does things</p>
        <button className="w-12.5 h-12.5 bg-amber-300" onClick={() => setOpen(true)} />
        {/* <CustomDialog draggableRef={draggableRef} open={open} setOpen={setOpen} Title="skelleton.exe"  > 
            <ReactPlayer src="https://www.youtube.com/watch?v=O8XfV8aPAyQ" 
            width={"400px"} 
            height={"400px"} 
            loop={true} 
            preload="auto"
            volume={1} 
            playing={true}
            controls={false}
             />
        </CustomDialog> */}
        <MovingCustomDialog draggableRef={draggableRef} open={open} setOpen={setOpen} Title="skelleton.exe" autoMove={true} > 
            <ReactPlayer src="https://www.youtube.com/watch?v=O8XfV8aPAyQ" 
            width={"400px"} 
            height={"400px"} 
            loop={true} 
            preload="auto"
            volume={1} 
            playing={true}
            controls={false}
             />
        </MovingCustomDialog>
            </div>
      </CustomLiner>
    </div>
  );
};

export default start;
