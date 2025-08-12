import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import './swiper.css';
import 'swiper/css/pagination';

import '@fortawesome/fontawesome-free/css/all.min.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faQuoteLeft } from '@fortawesome/free-solid-svg-icons';

import img10 from '../../assets/img10.png'
import img11 from '../../assets/img11.png'
import img12 from '../../assets/img12.png'



export const Testing = () => {



  return (
    <>
    <div style={{ width: '100%', height: '100%' }}>
      <Swiper
        spaceBetween={30}
        pagination={{ clickable: true }}
        modules={[Pagination]}
        className="swiper"
      >
        <SwiperSlide className="swiper-slide">
        <div className="revslide">
          <FontAwesomeIcon icon={faQuoteLeft} className='Review' /> 
          <h3 className='h3'>I’ve been eating their business lunches for the past 7 years. Not even once have I had any unpleasant experience. And the dishes always taste fresh and good!</h3>
              <img className='humanimg' src={img10} alt='img10'/>
              <h2 className='h-name'>Sam</h2>
              <h3 className='h-posted'>Posted on TripAdvidor</h3> 
          </div>
        </SwiperSlide>
        <SwiperSlide className="swiper-slide">
        <div className="revslide">
          <FontAwesomeIcon icon={faQuoteLeft} className='Review' /> 
          <h3 className='h3'>I’ve been eating their business lunches for the past 7 years. Not even once have I had any unpleasant experience. And the dishes always taste fresh and good!</h3>
              <img className='humanimg' src={img11} alt='img10'/>
              <h2 className='h-name'>Sam</h2>
              <h3 className='h-posted'>Posted on TripAdvidor</h3> 
          </div>
        </SwiperSlide>
        {/* <SwiperSlide className="swiper-slide">
        <div className="revslide">
          <FontAwesomeIcon icon={faQuoteLeft} className='Review' /> 
          <h3 className='h3'>I’ve been eating their business lunches for the past 7 years. Not even once have I had any unpleasant experience. And the dishes always taste fresh and good!</h3>
              <img className='humanimg' src={img12} alt='img10'/>
              <h2 className='h-name'>Sam</h2>
              <h3 className='h-posted'>Posted on TripAdvidor</h3> 
          </div>
        </SwiperSlide> */}

        
      </Swiper>
    </div>
    </>
  );
}
