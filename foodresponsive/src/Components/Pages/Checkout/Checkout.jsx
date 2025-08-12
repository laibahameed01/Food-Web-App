import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Row, Col, Typography, Card, Button } from 'antd';
import simage from '../../../assets/topmeal2.jpg';
import './Checkout.css';
import { Link } from 'react-router-dom';

const { Title } = Typography;

const Checkout = () => {
  const [checkoutData, setCheckoutData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const recievedData = await axios.get("http://localhost:3333/Checkout/getCart");
        if (recievedData.data.status === 1) {
          setCheckoutData(recievedData.data.data[0]);
        } else {
          console.error("Failed to fetch cart data", recievedData.data.message);
        }
      } catch (error) {
          console.error("Failed to fetch cart data", error);
      }
    };
    fetchData();
  }, []);

  if (!checkoutData) {
    return <div>Loading...</div>;
  }

  const { items, Subtotal, Total, Shipping } = checkoutData;

  return (
    <div className="checkout-container">
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={16}>
          {items.map(item => (
            <Card className='checkout-card' key={item.id}>
              <Row>
                <Col span={6}>
                  <img className='checkout-img' src={simage} alt={item.menuname} />
                </Col>
                <Col span={18}>
                  <Title level={4} className='checkout-item-title'>{item.menuname}</Title>
                  <p className='checkout-item-text'>Price: ${item.price}</p>
                  <p className='checkout-item-text'>Quantity: {item.quantity}</p>
                  <p className='checkout-item-text'>Total: ${item.total}</p>
                </Col>
              </Row>
            </Card>
          ))}
        </Col>
        <Col xs={24} lg={8}>
          <div className="order-summary">
            <Title level={4} className="order-summary-title1">Order Summary</Title>
            <Row className="order-summary-row">
              <Col span={12}>Subtotal:</Col>
              <Col span={12} style={{ textAlign: 'right' }}>${Subtotal}</Col>
            </Row>
            <Row className="order-summary-row">
              <Col span={12}>Shipping:</Col>
              <Col span={12} style={{ textAlign: 'right' }}>${Shipping}</Col>
            </Row>
            <Row className="order-summary-row">
              <Col span={12}><b>Total:</b></Col>
              <Col span={12} style={{ textAlign: 'right' }}><b>${Total}</b></Col>
            </Row>
          </div>
        </Col>
      </Row>
      <Row justify="center" style={{ marginTop: '20px' }}>
        <Link to='/PlaceOrder'>
          <Button type="primary" className='checkout-button'>Place Order</Button>
        </Link>
      </Row>
    </div>
  );
};

export default Checkout;
