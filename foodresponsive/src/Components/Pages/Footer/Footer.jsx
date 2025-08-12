import React from 'react';
import { Layout, Row, Col } from 'antd';
import {
  TwitterOutlined,
  FacebookOutlined,
  InstagramOutlined
} from '@ant-design/icons';
import './Footer.css';

const { Footer } = Layout;

const CustomFooter = () => {
  return (
    <Footer className="footer">
      <Row justify="space-between" align="middle">
        <Col xs={24} sm={12} className="footer-text-col">
          <span className="footer-text">Zemez ©. All rights reserved.</span>
        </Col>
        <Col xs={24} sm={12} className="footer-icons-col">
          <div className="footer-icons">
            <TwitterOutlined />
            <FacebookOutlined />
            <InstagramOutlined />
          </div>
        </Col>
      </Row>
    </Footer>
  );
};

export default CustomFooter;
