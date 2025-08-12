import './Desserts.css';
import axios from 'axios';
import { useEffect, useState } from 'react';
import dessertimg from '../../../assets/cardimage 1edit.jpg';
import { Row, Col, Space, Modal } from 'antd';
import ProductDetail from '../singleItem'; 


export const Desserts = () => {
    const [menuitem, setMenuitem] = useState([]);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [selectedItemId, setSelectedItemId] = useState(null);

    useEffect(() => {
        axios.get("http://localhost:3333/menuItems/getcatergory/665975a7d2ca68ee89a27bd6")
        .then((response) => {
            console.log(response.data.data);
            setMenuitem(response.data.data);
        });
    }, []);

    const showModal = (id) => {
        setSelectedItemId(id);
        setIsModalVisible(true);
    };

    const handleCancel = () => {
        setIsModalVisible(false);
        setSelectedItemId(null);
    };

    return (
        <>
            <div className='D-container'>
                <img className='D-img' src={dessertimg} alt='image' />
                <div className="D-text-overlay">DESSERTS</div>
            </div>  
            <Row gutter={[20, 20]} className="dessert-grid">
                {menuitem?.map((dessert, index) => (
                    <Col key={index} xs={24} sm={12} md={12} lg={12} className="dessert-item-col">
                        <Space className="dessert-item" onClick={() => showModal(dessert._id)}>
                            <Space className='dessert-item1'>{dessert.menuname}</Space>
                            <Space className='dessert-item2'>{dessert.description}</Space>
                            <Space className='dessert-item3'>{dessert.price}</Space>
                        </Space>
                    </Col>
                ))}
            </Row>
            <Modal
                title="Dessert Details"
                visible={isModalVisible}
                onCancel={handleCancel}
                footer={null}
            >
                {selectedItemId && <ProductDetail id={selectedItemId} />}
            </Modal>
        </>
    );
};
