import React from 'react';
import { Row, Col } from 'antd';
import './EndDiv.css';

const EndDiv = () => {
  return (
    <div className="container">
      <Row justify="center" gutter={[16, 16]}>
        <Col xs={22} md={7}>
          <div className="section">
            <h2>About us</h2>
            <p>
              Visit our restaurant to experience our relaxing atmosphere, to find a peace of mind and to enjoy our diverse, delicious, gourmet menu. Our extensive choice of side and main dishes and appetizers, as well as NA and alcoholic beverages are made to make your taste buds happy!
            </p>
          </div>
        </Col>
        <Col xs={22} md={7} offset={2}>
          <div className="section">
            <h2>Contact us</h2>
            <p>
              <span role="img" aria-label="location">📍</span> 6087 Richmond hwy, Alexandria, VA<br/>
              <span role="img" aria-label="phone">📞</span> 703 329 0632<br/>
              <span role="img" aria-label="clock">🕒</span> Mo-Fr 11:00-00:00, Sa-Su 15:00-00:00<br/>
              <span role="img" aria-label="email">📧</span> info@demolink.org
            </p>
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default EndDiv;

