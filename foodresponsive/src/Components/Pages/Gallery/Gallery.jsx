import React, { useState, useEffect } from 'react';
import './Gallery.css';
import img from '../../../assets/cardimd 1.jpg';
import video from '../../../video/videotimelapse.mp4';
import { ImageArray } from '../../Image/ImageArray';
import gal8 from '../../../assets/gal 8.jpg';
import { Image, Row, Col } from 'antd';

export const Gallery = () => {
  const [images, setImages] = useState(ImageArray);

  const newImage = {
    id: 8,
    url: gal8,
  };

  const sethere = (newImage) => {
    setImages((prevImages) => [...prevImages, newImage]);
  };

  useEffect(() => {
    console.log('use effect run');
    if (images.length <= 8) {
      sethere(newImage);
    }
  }, [images]);

  console.log('images', images);
  return (
    <>
      
    <div className='Vid-div'>
      <video width="100%" height="auto"  loop autoplay='' muted>
       <source src={require('../../../video/videotimelapse.mp4')} />
      </video>
      <div class="overlayvideoText">
        <p id="topText">Atmosphere Matters</p>
      </div>
    </div>

    {/* <h1 className='Gallery-heading'>Gallery</h1> */}

      <div className="gallery-images">
        <Row gutter={[16, 16]}>
          {images.map((image) => (
            <Col xs={24} sm={12} md={8} lg={8} key={image.id}>
              <Image width="100%" src={image.url} alt={`Image`} />
            </Col>
          ))}
        </Row>
      </div>
    </>
  );
};
