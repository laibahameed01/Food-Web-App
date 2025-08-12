import React, { useState, useEffect } from 'react';
import { Layout, Menu, Drawer, Button, Badge, Dropdown } from 'antd';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { MenuOutlined, ShoppingCartOutlined, DownOutlined } from '@ant-design/icons';
import './Navbar.css';

const { Header } = Layout;

const Navbar = () => {
  const cartItems = useSelector(state => state.cart.items);
  const cartItemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const [visible, setVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const showDrawer = () => {
    setVisible(true);
  };

  const onClose = () => {
    setVisible(false);
  };

  const mobileMenu = (
    <Menu>
      <Menu.Item key="2.1">
        <Link to='/Menu'>Menu</Link>
      </Menu.Item>
      <Menu.Item key="2.2">
        <Link to='/Desserts'>Desserts</Link>
      </Menu.Item>
      <Menu.Item key="2.3">
        <Link to='/Cooking'>Cooking</Link>
      </Menu.Item>
      <Menu.Item key="2.4">
        <Link to='/Brunch'>Brunch</Link>
      </Menu.Item>
    </Menu>
  );

  return (
    <Layout>
      <Header className="header">
        <div className="logo">RICARDO</div>
        <div className="mobile-icons">
          <Link to='/Cart'>
            <Badge
              count={cartItemCount}
              offset={[10, 0]}
              style={{ marginTop: '0px', right: '-3px' }}
            >
              <ShoppingCartOutlined />
            </Badge>
          </Link>
          <Button className="menuButton" type="primary" icon={<MenuOutlined />} onClick={showDrawer} />
        </div>
        <Drawer
          title="RICARDO"
          placement="right"
          onClose={onClose}
          visible={visible}
          className="drawer"
        >
          <Menu theme="light" mode="vertical">
            <Menu.Item key="1">
              <Link to='/Home'>Home</Link>
            </Menu.Item>
            <Dropdown overlay={mobileMenu} trigger={['click']}>
              <Menu.Item key="2" className="dropdown-link">
                Menu <DownOutlined />
              </Menu.Item>
            </Dropdown>
            <Menu.Item key="3">
              <Link to='/Gallery'>Gallery</Link>
            </Menu.Item>
            <Menu.Item key="4">
              <Link to='/'>Login</Link>
            </Menu.Item>
          </Menu>
        </Drawer>
        {!isMobile && (
          <Menu className="menu" theme="light" mode="horizontal">
            <Menu.Item key="1">
              <Link to='/Home'>Home</Link>
            </Menu.Item>
            <Menu.SubMenu key="2" title="Menu">
              <Menu.Item key="2.1">
                <Link to='/Menu'>Menu</Link>
              </Menu.Item>
              <Menu.Item key="2.2">
                <Link to='/Desserts'>Desserts</Link>
              </Menu.Item>
              <Menu.Item key="2.3">
                <Link to='/Cooking'>Cooking</Link>
              </Menu.Item>
              <Menu.Item key="2.4">
                <Link to='/Brunch'>Brunch</Link>
              </Menu.Item>
            </Menu.SubMenu>
            <Menu.Item key="3">
              <Link to='/Gallery'>Gallery</Link>
            </Menu.Item>
            <Menu.Item key="4">
              <Link to='/'>Login</Link>
            </Menu.Item>
            <Menu.Item key="5">
              <Link to='/Cart'>
                <Badge count={cartItemCount} offset={[10, 0]}>
                  <ShoppingCartOutlined />
                </Badge>
              </Link>
            </Menu.Item>
          </Menu>
        )}
      </Header>
    </Layout>
  );
};

export default Navbar;
