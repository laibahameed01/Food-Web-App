import React from 'react';
import { Link } from 'react-router-dom';
import { Row, Col, Button, Typography } from 'antd';
import './PlaceOrder.css';

const { Paragraph } = Typography;

export const PlaceOrder = () => {
  return (
    <div className="placeOrder-container">
      <Row justify="center" align="middle" className="order-row">
        <Col xs={24} md={16} lg={12} className="order-col">
          <Paragraph className="order-paragraph">
            Thank you for your order! Your order has been placed successfully.
          </Paragraph>
          <Link to="/Home">
            <Button type="primary" className="order-button">Back to Homepage</Button>
          </Link>
        </Col>
      </Row>
    </div>
  );
};
