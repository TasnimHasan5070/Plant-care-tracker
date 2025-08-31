import React from 'react';
import phoneimage3 from '../assets/phoneimage3.png'
import plantcare2 from '../assets/plantcare2.png'
import plantcollection2 from '../assets/plantcollection2.png'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Autoplay } from 'swiper/modules';
const Slider = () => {
    return (
        <div>
            <div className='border-2 max-w-[1320px] border-[#d2fa09] rounded-3xl mt-5 overflow-hidden'>
                <Swiper
      modules={[Autoplay]}
      loop={true}
      autoplay={{
        delay:2000,
        disableOnInteraction:false,
      }}
      spaceBetween={50}
      slidesPerView={1}
      onSlideChange={() => console.log('slide change')}
      onSwiper={(swiper) => console.log(swiper)}
    >
                     <SwiperSlide><div className='bg-[#e5ebab] rounded-3xl flex justify-between items-center px-8 cardo-regular'>
                        <img src={phoneimage3} alt="loading" className='overflow-hidden ml-8 my-2' />
                        <div className='mr-20'>
                        <h1 className='text-5xl text-yellow-800'>Embrace The Future<br></br>Of Gardening With<br></br>Plant Tracker Today!</h1>
                        <p className='text-yellow-800 mt-5'>With our user-friendly app,you can effortlessly keep an eye on<br></br> your plant's health.receive timely reminders for watering and fertillizing<br></br>and gain valuable insights into their grown process</p>
                      </div>
                      </div>
                      </SwiperSlide>
                       <SwiperSlide className='rounded-3xl overflow-hidden'>
                        <img src={plantcollection2} alt="loading" className='rounded-3xl overflow-hidden'/>
                      </SwiperSlide>
                      <SwiperSlide className='rounded-3xl'>
                           <img src={plantcare2} alt="loading" className='overflow-hidden rounded-3xl overflow-hidden' />
                      </SwiperSlide>
                      </Swiper>
                    </div>
        </div>
    );
};

export default Slider;