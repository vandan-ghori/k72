import React, { useRef } from "react";
import { useGSAP } from '@gsap/react';
import gsap from "gsap";
import img1 from "../assets/img/img1.jpg";
import img2 from "../assets/img/img2.jpg";
import img3 from "../assets/img/img3.jpg";
import img4 from "../assets/img/img4.jpg";
import img5 from "../assets/img/img5.jpg";
import img6 from "../assets/img/img6.jpg";
import img7 from "../assets/img/img7.jpg";
import img8 from "../assets/img/img8.jpg";
import img9 from "../assets/img/img9.jpg";
import img10 from "../assets/img/img11.jpg";
import img11 from "../assets/img/img10.jpg";


import { ScrollTrigger } from "gsap/all";

const Agence = () => {



  let imageDevRef = useRef(null);
  let imageRef = useRef(null);
  const imageArr = [img1,img2,img3,img4,img5,img6,img7,img8,img9,img10,img11];


  gsap.registerPlugin(ScrollTrigger);

  useGSAP(function () {
    gsap.to(imageDevRef.current,{
      scrollTrigger: {
        trigger:imageDevRef.current,
        start:"top 0%",
        end:"top -155%",
        pin:true,
        pinSpacing:true,
        pinReparent: true,
        pinType:'transform',
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
  const progress = self.progress;
  const maxIndex = imageArr.length - 1;

  const index = Math.floor(progress * imageArr.length);

  const imageIdx = Math.min(maxIndex, Math.max(0, index));

  if (imageRef.current.dataset.idx != imageIdx) {
    imageRef.current.src = imageArr[imageIdx];
    imageRef.current.dataset.idx = imageIdx; // store last index
  }
}

      }
    })
  })

  return (
    <div>
      <div className="section1 py-1">
      <div ref={imageDevRef} className="object-cover overflow-hidden h-[20vw] w-[15vw] rounded-3xl top-53 bg-red 500 absolute -z-50 left-[30vw]">
        <img ref={imageRef} src={img1} alt="" />
      </div>
      <div className="relative font-[font2]">
        <div className="mt-[55vh] ml-22.5">
          <h1 className="text-[20vw] uppercase leading-[18vw]">SEVEN7Y  <br />
          &nbsp; &nbsp; TWO</h1>
        </div>
        <div className="pl-[40%] ">
          <p className="text-6xl "> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;We’re inquisitive and open-minded, and we make sure creativity crowds out ego from every corner. A brand is a living thing, with values, a personality and a story. If we ignore that, we can achieve short-term success, but not influence that goes the distance. We bring that perspective to every brand story we help tell.</p>
        </div>
      </div>
    </div>
    <div className="section2 h-screen"></div>
    </div>
  );
};

export default Agence;
