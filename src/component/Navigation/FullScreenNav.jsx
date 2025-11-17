import React, { useContext } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import work1 from "../../assets/img/PJC_SiteK72_Thumbnail_640x290.jpg";
import work2 from "../../assets/img/WS---K72.ca---MenuThumbnail.jpg";
import agency1 from "../../assets/img/PLP_640x280.jpg";
import agency2 from "../../assets/img/Carl_640X290.jpg";
import heart from "../../assets/img/sklum-338911606-Photoroom.png";
import blog1 from "../../assets/img/50ff59cc0550df5b36543807a58db98c52e01a22274a317eafbfa5266941579b.png";
import blog2 from "../../assets/img/K72_article_ChatGPT_blogue.jpg";
import { NavbarContext } from "../../context/NavContext";

const FullScreenNav = () => {
  const fullNavLinksRef = useRef(null);
  const fullScreenRef = useRef(null)
  const [navOpen, setNavOpen] = useContext(NavbarContext)



  function gsapAnimation () {
    const tl = gsap.timeline()
    tl.to ('.fullscreennav', {
      display: 'block'
    })
    tl.to(".stairing", {
      height: '100%',
      stagger: {
        amount: -0.25,
      }
    })
    tl.to(".link", {
      opacity: 1,
      rotateX: 0,
      stagger: {
        amount: 0.25
      }
    })
    tl.to('.nav-link', {
      opacity:1
    })
  }

  function gsapAnimationRev () {
    const tl = gsap.timeline()
    tl.to(".link", {
      opacity: 0,
      rotateX: 90,
      stagger: {
        amount: 0.1
      }
    })
    tl.to(".stairing", {
      height: 0,
      stagger: {
        amount: 0.1,
      }
    })
    tl.to('.nav-link', {
      opacity:0
    })
    tl.to('.fullscreennav', {
      display: 'none',
    })
  }

  useGSAP(function () {
    if(navOpen) {
      gsapAnimation()
    } else {
      gsapAnimationRev()
    }
  },[navOpen])

  return (
    <div ref={fullScreenRef} id="fullscreennav" className="fullscreennav z-50 overflow-hidden hidden text-white h-screen w-full absolute">
      <div className="h-screen w-full fixed">
        <div className="h-full w-full flex">
          <div className="stairing h-full w-1/5 bg-black"></div>
          <div className="stairing h-full w-1/5 bg-black"></div>
          <div className="stairing h-full w-1/5 bg-black"></div>
          <div className="stairing h-full w-1/5 bg-black"></div>
          <div className="stairing h-full w-1/5 bg-black"></div>
        </div>
      </div>
      <div ref={fullNavLinksRef} className="relative">
        <div className="nav-link flex w-full justify-between p-5 items-start">
          <div className="p-2.5">
            <div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="103"
                height="44"
                viewBox="0 0 103 44"
              >
                <path
                  fill="white"
                  fillRule="evenodd"
                  d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"
                ></path>
              </svg>
            </div>
          </div>
          <div onClick={() =>  {
            setNavOpen(false)
          }} className="h-28 relative w-28 pr-2 cursor-pointer">
            <div className="h-38 w-1 -rotate-45 origin-top absolute bg-[#D3FD56]"></div>
            <div className="h-38 w-1 rotate-45 right-0 origin-top absolute bg-[#D3FD56]"></div>
            <div></div>
          </div>
        </div>
        <div className="">
          <div className="relative origin-top link border-t-2 border-white ">
            <h1 className="font-[font2] text-[8vw] pt-5 leading-[0.8] text-center uppercase">
              Project
            </h1>
            <div className="absolute moveLink flex text-black bg-[#D3FD56] top-0">
              <div className="moveX flex items-center">
                <h2 className="font-[font2] whitespace-nowrap text-[8vw] pt-5 leading-[0.8] text-center uppercase">
                  &nbsp;See Everthing&nbsp;
                </h2>
                <img
                  className="h-26 w-80 object-center shrink-0 rounded-full"
                  src={work1}
                  alt=""
                />
                <h2 className="font-[font2] whitespace-nowrap text-[8vw] pt-5 leading-[0.8] text-center uppercase">
                  &nbsp;See Everthing&nbsp;
                </h2>
                <img
                  className="h-26 w-80 object-cover shrink-0 rounded-full"
                  src={work2}
                  alt=""
                />
              </div>

              <div className="moveX flex items-center">
                <h2 className="font-[font2] whitespace-nowrap text-[8vw] pt-5 leading-[0.8] text-center uppercase">
                  &nbsp;See Everthing&nbsp;
                </h2>
                <img
                  className="h-26 w-80 object-center shrink-0 rounded-full"
                  src={work1}
                  alt=""
                />
                <h2 className="font-[font2] whitespace-nowrap text-[8vw] pt-5 leading-[0.8] text-center uppercase">
                  &nbsp;See Everthing&nbsp;
                </h2>
                <img
                  className="h-26 w-80 object-cover shrink-0 rounded-full"
                  src={work2}
                  alt=""
                />
              </div>
            </div>
          </div>

          <div className="relative origin-top link border-t-2 border-white ">
            <h1 className="font-[font2] text-[8vw] pt-5 leading-[0.8] text-center uppercase">
              agency
            </h1>
            <div className="absolute moveLink flex text-black bg-[#D3FD56] top-0">
              <div className="moveX flex items-center">
                <h2 className="font-[font2] whitespace-nowrap text-[8vw] pt-5 leading-[0.8] text-center uppercase">
                  &nbsp;know us &nbsp;
                </h2>
                <img
                  className="h-26 w-80 object-center shrink-0 rounded-full"
                  src={agency1}
                  alt=""
                />
                <h2 className="font-[font2] whitespace-nowrap text-[8vw] pt-5 leading-[0.8] text-center uppercase">
                  &nbsp;know us &nbsp;
                </h2>
                <img
                  className="h-26 w-80 object-cover shrink-0 rounded-full"
                  src={agency2}
                  alt=""
                />
              </div>

              <div className="moveX flex items-center">
                <h2 className="font-[font2] whitespace-nowrap text-[8vw] pt-5 leading-[0.8] text-center uppercase">
                  &nbsp;know us &nbsp;
                </h2>
                <img
                  className="h-26 w-80 object-center shrink-0 rounded-full"
                  src={agency1}
                  alt=""
                />
                <h2 className="font-[font2] whitespace-nowrap text-[8vw] pt-5 leading-[0.8] text-center uppercase">
                  &nbsp;know us &nbsp;
                </h2>
                <img
                  className="h-26 w-80 object-cover shrink-0 rounded-full"
                  src={agency2}
                  alt=""
                />
              </div>
            </div>
          </div>

          <div className="relative origin-top link border-t-2 border-white ">
            <h1 className="font-[font2] text-[8vw] pt-5 leading-[0.8] text-center uppercase">
              contact
            </h1>
            <div className="absolute moveLink flex text-black bg-[#D3FD56] top-0">
              <div className="moveX flex items-center">
                <h2 className="font-[font2] whitespace-nowrap text-[8vw] pt-5 leading-[0.8] text-center uppercase">
                  &nbsp;send us fax&nbsp;
                </h2>
                <img
                  className="h-26 w-80 object-center shrink-0 rounded-full"
                  src={heart}
                  alt=""
                />
                <h2 className="font-[font2] whitespace-nowrap text-[8vw] pt-5 leading-[0.8] text-center uppercase">
                  &nbsp;send us fax&nbsp;
                </h2>
                <img
                  className="h-26 w-80 object-cover shrink-0 rounded-full"
                  src={heart}
                  alt=""
                />
              </div>

              <div className="moveX flex items-center">
                <h2 className="font-[font2] whitespace-nowrap text-[8vw] pt-5 leading-[0.8] text-center uppercase">
                  &nbsp;send us fax&nbsp;
                </h2>
                <img
                  className="h-26 w-80 object-center shrink-0 rounded-full"
                  src={heart}
                  alt=""
                />
                <h2 className="font-[font2] whitespace-nowrap text-[8vw] pt-5 leading-[0.8] text-center uppercase">
                  &nbsp;send us fax&nbsp;
                </h2>
                <img
                  className="h-26 w-80 object-cover shrink-0 rounded-full"
                  src={heart}
                  alt=""
                />
              </div>
            </div>
          </div>

          <div className="relative origin-top link border-y-2 border-white ">
            <h1 className="font-[font2] text-[8vw] pt-5 leading-[0.8] text-center uppercase">
              blog
            </h1>
            <div className="absolute moveLink flex text-black bg-[#D3FD56] top-0">
              <div className="moveX flex items-center">
                <h2 className="font-[font2] whitespace-nowrap text-[8vw] pt-5 leading-[0.8] text-center uppercase">
                  &nbsp;read article&nbsp;
                </h2>
                <img
                  className="h-26 w-80 object-center shrink-0 rounded-full"
                  src={blog1}
                  alt=""
                />
                <h2 className="font-[font2] whitespace-nowrap text-[8vw] pt-5 leading-[0.8] text-center uppercase">
                  &nbsp;read article&nbsp;
                </h2>
                <img
                  className="h-26 w-80 object-cover shrink-0 rounded-full"
                  src={blog2}
                  alt=""
                />
              </div>

              <div className="moveX flex items-center">
                <h2 className="font-[font2] whitespace-nowrap text-[8vw] pt-5 leading-[0.8] text-center uppercase">
                  &nbsp;read article&nbsp;
                </h2>
                <img
                  className="h-26 w-80 object-center shrink-0 rounded-full"
                  src={blog1}
                  alt=""
                />
                <h2 className="font-[font2] whitespace-nowrap text-[8vw] pt-5 leading-[0.8] text-center uppercase">
                  &nbsp;read article&nbsp;
                </h2>
                <img
                  className="h-26 w-80 object-cover shrink-0 rounded-full"
                  src={blog2}
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FullScreenNav;
