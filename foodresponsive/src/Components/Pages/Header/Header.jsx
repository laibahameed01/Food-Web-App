import React from 'react';
import './Header.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faMapMarkerAlt,
  faPhoneAlt,
  faClock,
  faSearch,
} from '@fortawesome/free-solid-svg-icons';
import { 
    faTwitter,
    faFacebookF,
    faInstagram,
  } from '@fortawesome/free-brands-svg-icons';
import { Col, Input, Row } from 'antd';

export const Header = () => {
  return (
    <>
      <Row className='header-container'>  
        <Col xs={24} sm={24} md={8} lg={6} className='location'>
          <p><FontAwesomeIcon icon={faMapMarkerAlt} className='icon' />6087 Richmond hwy, Alexandria, VA</p>
        </Col>

        <Col xs={24} sm={24} md={4} lg={4} className='phone'>
          <p className='number'><FontAwesomeIcon icon={faPhoneAlt} className='picon' />703 329 0632</p>
        </Col>

        <Col xs={24} sm={24} md={8} lg={6} className='openingtime'>
          <p><FontAwesomeIcon icon={faClock} className='icon' />Mo-Fr 11:00-00:00, Sa-Su 15:00-00:00</p>
        </Col>

        <Col xs={24} sm={24} md={6} lg={4} className='search'>
          <Input className='searchinput' placeholder="Search..." />
          <FontAwesomeIcon icon={faSearch} className='searchicon' />
        </Col>

        <Col xs={24} sm={24} md={6} lg={2} className='socialicons'>
          <FontAwesomeIcon icon={faTwitter} className='ticon' />
          <FontAwesomeIcon icon={faFacebookF} className='ficon' />
          <FontAwesomeIcon icon={faInstagram} className='iicon' />
        </Col>
      </Row>
    </>
  );
};
