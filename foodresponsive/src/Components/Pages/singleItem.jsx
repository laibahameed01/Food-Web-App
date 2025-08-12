import React, { useEffect, useState } from 'react';
import { Card, Button, Typography, Row, Col, Spin } from 'antd';
import { ShoppingCartOutlined } from '@ant-design/icons';
import { useDispatch } from 'react-redux';
import { addToCart } from '../Features/cartSlice';
import axios from 'axios';
import simage from '../../assets/topmeal2.jpg';
import './SingleItem.css';

const { Title, Text } = Typography;

const ProductDetail = ({ id }) => {
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`http://localhost:3333/menuItems/getMenuItem/${id}`);
        setItem({ ...response.data.data, id });
        setLoading(false);
      } catch (error) {
        setError(error.message);
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleAddToCart = () => {
    dispatch(addToCart(item));
  };

  if (loading) {
    return <div className="loading"><Spin /> Loading...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  if (!item) {
    return <div className="no-item">Item not found</div>;
  }

  return (
    <div className="product-detail">
      <Row justify="center">
        <Col xs={24} md={20} lg={16}>
          <Card
            className='single-card'
            cover={<img alt={item.menuname} src={simage} className='product-image' />}
          >
            <Title level={2} className='product-title'>{item.menuname}</Title>
            <Title level={3} className='product-price'>${item.price}</Title>
            <Text className='product-description'>{item.description}</Text>
            <Button type="primary" icon={<ShoppingCartOutlined />} className='add-to-cart-button' onClick={handleAddToCart}>
              Add to Cart
            </Button>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default ProductDetail;
