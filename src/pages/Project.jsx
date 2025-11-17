import React from 'react'
import i1  from '../assets/img/project/1.jpg'
import i2  from '../assets/img/project/2.jpg'
import i3  from '../assets/img/project/3.jpg'
import i4  from '../assets/img/project/4.jpg'
import i5  from '../assets/img/project/5.jpg'
import i6  from '../assets/img/project/6.jpg'
import i7  from '../assets/img/project/7.jpg'
import i8  from '../assets/img/project/8.jpg'
import i9  from '../assets/img/project/9.jpg'
import i10 from '../assets/img/project/10.jpg'
import i11 from '../assets/img/project/11.jpg'
import i12 from '../assets/img/project/12.jpg'
import i13 from '../assets/img/project/13.jpg'
import i14 from '../assets/img/project/14.jpg'
import i15 from '../assets/img/project/15.jpg'
import i16 from '../assets/img/project/16.jpg'
import Card from '../component/Project/Card'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'



const Project = () => {

  const img = [{d1:i1,d2:i2},{d1:i3,d2:i4},{d1:i5,d2:i6},{d1:i7,d2:i8},{d1:i9,d2:i10},{d1:i11,d2:i12},{d1:i13,d2:i14},{d1:i15,d2:i16}]
   gsap.registerPlugin(ScrollTrigger);

  useGSAP(function () {
    gsap.from('.hero', {
      height: 0,
      stagger:{
        amount: 2
      },
      scrollTrigger: {
        trigger:'.lol',
        start: 'top 100%',
        end: 'top -500%',
        scrub: true
      }
    })
  })

  return (
    <div className='p-4'>
      <div className='pt-[35vh]'> 
        <h2 className='font-[font-2] text-[13vw] uppercase'>projects</h2>
      </div>

      <div className='-mt-18 lol'>
        {img.map(function (elem, idx) {
          return <div key={idx} className="hero h-[550px] flex gap-4 mb-4 w-full  "> 
            <Card img1={elem.d1} img2={elem.d2}/>
          </div>
        })}
      </div>
    </div>
  )
}

export default Project
