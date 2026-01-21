import React from 'react';
import { BsFillPlayFill, BsPauseFill } from 'react-icons/bs';
import { vid } from '../constants'; // Assuming 'vid' is the video source URL

const Intro = () => {
    const [playVideo, setPlayVideo] = React.useState(false);
    const vidRef = React.useRef();

    const handleVideo = () => {
        setPlayVideo((prevPlayVideo) => !prevPlayVideo);

        if (playVideo) {
            vidRef.current.pause();
        } else {
            vidRef.current.play();
        }
    };

    return (
        <div className="h-screen relative">
            <video
                src={vid}
                ref={vidRef}
                type="video/mp4"
                loop
                controls={false}
                muted
                className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/25 flex justify-center items-center">
                <div
                    className="w-[100px] h-[100px] rounded-full border border-solid border-golden cursor-pointer flex justify-center items-center"
                    onClick={handleVideo}
                >
                    {playVideo ? (
                        <BsPauseFill color="#fff" fontSize={30} />
                    ) : <BsFillPlayFill color="#fff" fontSize={30} />}
                </div>
            </div>
        </div>
    );
};

export default Intro;