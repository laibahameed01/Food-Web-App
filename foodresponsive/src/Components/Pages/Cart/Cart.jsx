import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { Table, InputNumber, Button, Row, Col, Typography } from 'antd';
import { updateQuantity, removeItem } from '../../Features/cartSlice';
import axios from 'axios';
import simage from '../../../assets/topmeal2.jpg';
import './Cart.css';

const { Title } = Typography;

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector(state => state.cart.items);
  const [productDetails, setProductDetails] = useState([]);
  const [loading, setLoading] = useState(true);
  const shippingCost = 45;

  console.log(cartItems, "items inside cart");

  useEffect(() => {
    const fetchProductDetails = async () => {
      setLoading(true);
      try {
        const productDetailsPromises = cartItems.map(item =>
          axios.get(`http://localhost:3333/menuItems/getMenuItem/${item.id}`)
        );
        const productDetailsResponses = await Promise.all(productDetailsPromises);
        const details = productDetailsResponses.map((response, index) => ({
          ...response.data.data,
          id: cartItems[index].id,
          quantity: cartItems[index].quantity,
          total: cartItems[index].total,
        }));
        console.log("Product details responses:", productDetailsResponses);
        setProductDetails(details);
      } catch (error) {
        console.error("Failed to fetch product details", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProductDetails();
  }, [cartItems]);

  console.log("Updated product details:", productDetails);

  const handleUpdateQuantity = async (id, quantity) => {
    try {
      const item = productDetails.find(item => item.id === id);
      dispatch(updateQuantity({ id, quantity, price: item.price }));
    } catch (error) {
      console.error("Failed to update quantity", error);
    }
  };

  const handleRemoveItem = async (id) => {
    try {
      dispatch(removeItem(id));
    } catch (error) {
      console.error("Failed to remove item", error);
    }
  };

  const calculateSubtotal = () => {
    return productDetails.reduce((acc, item) => acc + item.total, 0);
  };

  const calculateTotal = () => {
    return calculateSubtotal() + shippingCost;
  };

  const saveCartData = async () => {
    const postData = {
      items: productDetails,
      Subtotal: calculateSubtotal(),
      Total: calculateTotal(),
      Shipping: shippingCost
    };

    try {
      await axios.post("http://localhost:3333/Checkout/Createcheckouttable", postData);
      console.log('data saved in db');
      navigate('/checkout');
    } catch (error) {
      console.error("Failed to save cart data", error);
    }
  };

  const columns = [
    {
      title: 'Product Image',
      dataIndex: 'image',
      key: 'image',
      render: (text) => <img src={simage} alt="product" style={{ width: '50px' }} />,
    },
    {
      title: 'Name',
      dataIndex: 'menuname',
      key: 'menuname',
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      render: (price) => `$${price}`,
    },
    {
      title: 'Quantity',
      dataIndex: 'quantity',
      key: 'quantity',
      render: (text, record) => (
        <InputNumber
          min={1}
          value={record.quantity}
          onChange={(value) => handleUpdateQuantity(record.id, value)}
        />
      ),
    },
    {
      title: 'Total',
      dataIndex: 'total',
      key: 'total',
      render: (total) => `$${total}`,
    },
    {
      title: '',
      key: 'action',
      render: (text, record) => (
        <Button type="danger" onClick={() => handleRemoveItem(record.id)}>X</Button>
      ),
    },
  ];

  return (
    <div className="cart-container">
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={16}>
          <Table
            columns={columns}
            dataSource={productDetails}
            pagination={false}
            summary={() => (
              <>
                <Table.Summary.Row>
                  <Table.Summary.Cell colSpan={4} align="right">
                    Subtotal:
                  </Table.Summary.Cell>
                  <Table.Summary.Cell>
                    <Title level={5} style={{ margin: 0 }}>${calculateSubtotal()}</Title>
                  </Table.Summary.Cell>
                </Table.Summary.Row>
                <Table.Summary.Row>
                  <Table.Summary.Cell colSpan={4} align="right">
                    Shipping:
                  </Table.Summary.Cell>
                  <Table.Summary.Cell>
                    <Title level={5} style={{ margin: 0 }}>${shippingCost}</Title>
                  </Table.Summary.Cell>
                </Table.Summary.Row>
                <Table.Summary.Row>
                  <Table.Summary.Cell colSpan={4} align="right">
                    Total:
                  </Table.Summary.Cell>
                  <Table.Summary.Cell>
                    <Title level={5} style={{ margin: 0 }}>${calculateTotal()}</Title>
                  </Table.Summary.Cell>
                </Table.Summary.Row>
              </>
            )}
            className="cart-table"
          />
        </Col>
        <Col xs={24} lg={8}>
          <div className="cart-summary">
            <Title level={4} className="cart-total-title">Total</Title>
            <Row className="cart-summary-row">
              <Col span={12} className="cart-summary-label">Subtotal:</Col>
              <Col span={12} className="cart-summary-value">${calculateSubtotal()}</Col>
            </Row>
            <Row className="cart-summary-row">
              <Col span={12} className="cart-summary-label">Shipping:</Col>
              <Col span={12} className="cart-summary-value">${shippingCost}</Col>
            </Row>
            <Row className="cart-summary-row">
              <Col span={12} className="cart-summary-total-label"><b>Total:</b></Col>
              <Col span={12} className="cart-summary-total-value"><b>${calculateTotal()}</b></Col>
            </Row>
            <Link to='Checkout'>
              <Button
                type="primary"
                className="cart-checkout-button"
                onClick={saveCartData}
                danger
              >
                Check Out
              </Button>
            </Link>
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default Cart;
