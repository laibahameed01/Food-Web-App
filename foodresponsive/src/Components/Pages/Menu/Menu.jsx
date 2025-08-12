// import React from 'react'
// import './Menu.css'
// import axios from 'axios'
// import { useEffect, useState } from 'react'
// import cardImg1 from '../../../assets/cardimage 1.jpg'
// import cardImg2 from '../../../assets/cardimage2edit.jpg'
// import cardImg3 from '../../../assets/card image 3edit.jpg'
// import { Link } from 'react-router-dom'
// import { Col, Row, Space, Image, Typography } from 'antd';
// const { Title } = Typography;


// export const Menu = () => {
//   const [ctegories, setCtegories] = useState([]);
//   useEffect(() => {
//     axios.get('http://localhost:3333/Categories/GetcategoriesData')
//     .then((response) =>{
//       console.log(response.data.data)
//       setCtegories(response.data.data);
//     })
//   }, [])
//   return (
//     <>

//       <Row className='card-container'>
//         <Col xs={8}>
//         <Link to="/Desserts">
//           <Space class="card">
//             <img className='cardImg' src={cardImg1} alt='img1' />
//             <Title level={4} className="Detext-overlay">DESSERTS</Title>
//           </Space>
//         </Link></Col>
//         <Col xs={8}>
//         <Link to="/Cooking">
//           <Space class="card">
//             <img className='cardImg' src={cardImg2} alt='img1' />
//             <Title level={4} className="Detext-overlay">COOKING</Title>
//           </Space>
//         </Link></Col>
//         <Col xs={8}>
//         <Link to="/Brunch">
//           <Space class="card">
//             <img className='cardImg' src={cardImg3} alt='img1' />
//             <Title level={4} className="Detext-overlay">BRUNCH</Title>
//           </Space>
//         </Link></Col>
//       </Row>
//     </>
//   )
// }



import React from 'react'
import './Menu.css'
import axios from 'axios'
import { useEffect, useState } from 'react'
import cardImg1 from '../../../assets/cardimage 1.jpg'
import cardImg2 from '../../../assets/cardimage2edit.jpg'
import cardImg3 from '../../../assets/card image 3edit.jpg'
import { Link } from 'react-router-dom'
import { Col, Row, Space, Image, Typography, Card } from 'antd';
const { Title } = Typography;

export const Menu = () => {

  const cardData = [
    {
      title: 'Desserts',
      image: cardImg1,
      path: '/Desserts'

    },
    {
      title: 'Cooking',
      image: cardImg2,
      path: '/Cooking'

    },
    {
      title: 'Brunch',
      image: cardImg3,
      path: '/Brunch'

    },
  ];
  return (
    <div className="menunew-cards">
          <Row>
            {cardData.map((card, index) => (
              <Col xs={24} sm={12} md={8} key={index}>
                <Card
            className="single-menu-card"
            cover={
              <Link to={card.path}>
                <img alt="card "src={card.image} />
              </Link>
            }
          >
                  <div className="cardmenu-overlay">
                    <Title level={3} className="card-titlemenu" style={{ color: '#fff', fontSize: '3em' }} >{card.title}</Title>
                  </div>
                </Card>
              </Col>
            ))}
          </Row>
        </div>

  )
}
