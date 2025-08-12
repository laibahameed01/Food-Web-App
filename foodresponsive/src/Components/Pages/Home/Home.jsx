import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
// import './swiper.css';
import 'swiper/css/pagination';

import './Home.css'
import { Link } from 'react-router-dom';
import '@fortawesome/fontawesome-free/css/all.min.css';
import { Layout, Button, Typography, Row, Col, Card, Tag, Carousel } from 'antd';
import { CoffeeOutlined, RestOutlined, AppstoreOutlined } from '@ant-design/icons';


import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import WLcmimage from '../../../assets/showcase_editbg.jpg'
// Characofres

import img7 from '../../../assets/img7.png'
import img8 from '../../../assets/img8.png'
import img9 from '../../../assets/img9.png'

// Categoriescars
import cardImg1 from '../../../assets/cardimage 1.jpg'
import cardImg2 from '../../../assets/cardimage2edit.jpg'
import cardImg3 from '../../../assets/card image 3edit.jpg'
// about

import wimg from '../../../assets/wimg.png'
import wimg1 from '../../../assets/waiter white.jpg'

// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faQuoteLeft } from '@fortawesome/free-solid-svg-icons';

// booktablr

import tableimg from '../../../assets/BooktableFriday.jpg'

// topmeals

import McardImg1 from '../../../assets/topmeal1.jpg'
import McardImg2 from '../../../assets/topmeal2.jpg'
import McardImg3 from '../../../assets/topmeal3.jpg'

// REviews

// import { faQuoteLeft } from '@fortawesome/free-solid-svg-icons';
import img10 from '../../../assets/img10.png'
import img11 from '../../../assets/img11.png'
import img12 from '../../../assets/img12.png'



const { Header, Content } = Layout;
const { Title, Paragraph, Text, Input } = Typography;


export const Home = () => {

const slides = [
  {
    text: "I've been eating their business lunches for the past 7 years. Not even once have I had any unpleasant experience. And the dishes always taste fresh and good!",
    img: img10,
    name: "Sam",
    source: "Posted on TripAdvisor"
  },
  {
    text: "I've been eating their business lunches for the past 7 years. Not even once have I had any unpleasant experience. And the dishes always taste fresh and good!",
    img: img11,
    name: "Sam",
    source: "Posted on TripAdvisor"
  },
  {
    text: "I've been eating their business lunches for the past 7 years. Not even once have I had any unpleasant experience. And the dishes always taste fresh and good!",
    img: img12,
    name: "Sam",
    source: "Posted on TripAdvisor"
  }
];


  const features = [
    {
      icon: <RestOutlined style={{ fontSize: '48px', color: '#D4A14D' }} />,
      title: 'Cozy, spacious area!',
      description: 'Enjoy our individual booths, that are spread across our spacious, well-lit halls...',
    },
    {
      icon: <CoffeeOutlined style={{ fontSize: '48px', color: '#D4A14D' }} />,
      title: 'Beverages for all tastes',
      description: 'From roasted Ethiopian coffee to any alcohol beverage, our bar menu features it all...',
    },
    {
      icon: <AppstoreOutlined style={{ fontSize: '48px', color: '#D4A14D' }} />,
      title: 'Diverse menu',
      description: 'We have both meat and vegetarian dishes here, on par with delicious desserts!',
    },
  ];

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

  const meals = [
    {
      image: McardImg1,
      label: "Chief's Special",
      title: 'Imported salmon steak',
    },
    {
      image: McardImg2,
      label: "Chief's Special",
      title: 'Pumpkin soup',
    },
    {
      image: McardImg3,
      label: "Chief's Special",
      title: 'Filet mignon',
    },
  ];


  return (
    <>


      <Layout className="layoutWlcm">
        <Header className="Wlcmheader">
        </Header>
        <Content className="Wlcmcontent">
          <div className="WLcmhero">
            <div className="Wlcmhero-text">
              <Title className="Wlcm-text1" level={2} style={{ color: '#fff' }}>Welcome to</Title>
              <Title className="Wlcm-text2" style={{ color: '#fff' }}>RICARDO RESTAURANT</Title>
              <Text className="Wlcm-text3" style={{ color: '#fff', fontSize: '20px' }}>Making The Delicious Premium Food Since 1990</Text>
              <Text className="Wlcm-text3" style={{ color: '#fff', fontSize: '16px', display: 'block', marginTop: '10px' }}>Book Online Or Call (555)123-4567</Text>
              <Button type="primary" size="large" style={{ marginTop: '20px' }}>Make a Reservation</Button>
            </div>
          </div>
        </Content>
      </Layout>


      <div className="feature-container">
        <Row gutter={[24, 48]} justify="center">
          {features.map((feature, index) => (
            <Col xs={24} sm={12} md={12} lg={10} xl={8} key={index} className="feature">
              {feature.icon}
              <Title level={4}>{feature.title}</Title>
              <Text>{feature.description}</Text>
            </Col>
          ))}
        </Row>
      </div>



      <div className="menu-cards">
        <Row>
          {cardData.map((card, index) => (
            <Col xs={24} sm={12} md={8} key={index}>
              <Card
                className="menu-card"
                cover={
                  <Link to={card.path}>
                    <img alt="card " src={card.image} />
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




      <div className="Aboutcontainer">
        <Row>
          <Col xs={24} sm={24} md={12} className="text-col">
            <h1 className="aboutheading">Experience<br />The taste of Italy!</h1>
            <p className="aboutpara">
              While we stay true to the traditional recipes and the relaxed
              atmosphere, our restaurant also aspires to constantly add fusion-style.
            </p>
            <i className="fas fa-quote-left" aria-hidden="true">
              <h1 className="aboutpara2">Ricardo restaurant is just like life: a working mix of old and new
                approaches, but in culinary business</h1>
            </i>
            <div><a href="#" className="aboutlink" >About us</a></div>

          </Col>
          <Col xs={24} sm={24} md={12} className="aboutimage-col">
            <img src={wimg} alt="Chef" className="chef-image" />
            <img src={wimg1} alt='Chefres' className='chef-res' />
          </Col>
        </Row>
      </div>


      <div className="booking-section">
        <Row>
          <Col xs={24} md={24} className="tableimage-col">
            <img src={tableimg} alt="Booking Image" className="tablebooking-image" />
            <div className="tableoverlay-text">
              <h2>Book a table for Friday and get a discount</h2>
              <p>
                Each person, who will put a table on reserve for this Friday night,
                will be given a 10% discount on all menu items, including NA and alcoholic beverages!
              </p>
              <Button type='primary'>Book Now</Button>
            </div>
          </Col>
        </Row>
      </div>



      <div className="meals-container">
        <Title level={3} className="meals-head">Top Rated Meals</Title>
        <Row gutter={[0]} justify="center">
          {meals.map((meal, index) => (
            <Col xs={24} sm={12} md={8} lg={6} key={index} className="meal-item">
              <div className="meal-image-wrapper">
                <img src={meal.image} alt={meal.title} className="meal-image" />
                <Button className="meal-label">{meal.label}</Button>
              </div>
              <div className="meal-title"><Text className='mealText' >{meal.title}</Text></div>
            </Col>
          ))}
        </Row>
      </div>




                     
      <Swiper
        spaceBetween={30}
        pagination={{ clickable: true }}
        modules={[Pagination]}
        className="swiper"
      >
        <SwiperSlide >
        <div className="revslide">
          <FontAwesomeIcon icon={faQuoteLeft} className='Review' /> 
          <h3 className='h3'>I’ve been eating their business lunches for the past 7 years. Not even once have I had any unpleasant experience. And the dishes always taste fresh and good!</h3>
              <img className='humanimg' src={img10} alt='img10'/>
              <h2 className='h-name'>Sam</h2>
              <h3 className='h-posted'>Posted on TripAdvidor</h3> 
          </div>
        </SwiperSlide>
        <SwiperSlide >
        <div className="revslide">
          <FontAwesomeIcon icon={faQuoteLeft} className='Review' /> 
          <h3 className='h3'>I’ve been eating their business lunches for the past 7 years. Not even once have I had any unpleasant experience. And the dishes always taste fresh and good!</h3>
              <img className='humanimg' src={img11} alt='img10'/>
              <h2 className='h-name'>Sam</h2>
              <h3 className='h-posted'>Posted on TripAdvidor</h3> 
          </div>
        </SwiperSlide>
        <SwiperSlide >
        <div className="revslide">
          <FontAwesomeIcon icon={faQuoteLeft} className='Review' /> 
          <h3 className='h3'>I’ve been eating their business lunches for the past 7 years. Not even once have I had any unpleasant experience. And the dishes always taste fresh and good!</h3>
              <img className='humanimg' src={img12} alt='img10'/>
              <h2 className='h-name'>Sam</h2>
              <h3 className='h-posted'>Posted on TripAdvidor</h3> 
          </div>
        </SwiperSlide>

        
      </Swiper>
    




{/* <>
      <Swiper
        spaceBetween={30}
        pagination={{
          clickable: true,
        }}
        modules={[Pagination]}
        className="mySwiper"
      >
        <SwiperSlide><h3 className="h3"> this is  testing </h3>
        <img className="humanimg" src={img12} alt="Review" />
        <h2 className="h-name"> dsjgfjdshgfsjdfh</h2>
        <h3 className="h-posted">sdjshdjshdkjs</h3></SwiperSlide>
        <SwiperSlide>Slide 2</SwiperSlide>

      </Swiper>
    </> */}




      {/* <div className='RevWrapper'>
  <div className="Revcontainer">
    {slides.map((slide, index) => (
      <div
        key={index}
        className="revslide"
        style={{ display: isSmallScreen ? (index === currentSlide ? 'block' : 'none') : 'block' }}
      >
        <h3 className="h3">{slide.text}</h3>
        <img className="humanimg" src={slide.img} alt="Review" />
        <h2 className="h-name">{slide.name}</h2>
        <h3 className="h-posted">{slide.source}</h3>
      </div>
    ))}

    {isSmallScreen && (
      <div className="dots-container">
        {slides.map((_, index) => (
          <span
            key={index}
            className={`dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(index)}
          ></span>
        ))}
      </div>
    )}
  </div>
</div> */}

      {/* <div class="Revcontainer">
      <div className="revslide">
          <FontAwesomeIcon icon={faQuoteLeft} className='Review' /> 
          <h3 className='h3'>I’ve been eating their business lunches for the past 7 years. Not even once have I had any unpleasant experience. And the dishes always taste fresh and good!</h3>
              <img className='humanimg' src={img11} alt='img10'/>
              <h2 className='h-name'>Sam</h2>
              <h3 className='h-posted'>Posted on TripAdvidor</h3> 
          </div>
          
          <div className="revslide">
          <FontAwesomeIcon icon={faQuoteLeft} className='Review' /> 
          <h3 className='h3'>I’ve been eating their business lunches for the past 7 years. Not even once have I had any unpleasant experience. And the dishes always taste fresh and good!</h3>
              <img className='humanimg' src={img11} alt='img10'/>
              <h2 className='h-name'>Sam</h2>
              <h3 className='h-posted'>Posted on TripAdvidor</h3> 
          </div>

          <div className="revslide">
          <FontAwesomeIcon icon={faQuoteLeft} className='Review' /> 
          <h3 className='h3'>I’ve been eating their business lunches for the past 7 years. Not even once have I had any unpleasant experience. And the dishes always taste fresh and good!</h3>
              <img className='humanimg' src={img12} alt='img10'/>
              <h2 className='h-name'>Sam</h2>
              <h3 className='h-posted'>Posted on TripAdvidor</h3> 
          </div>
    </div> */}
{/* 567890-gy88yr89en88tup */}



<div class="likefood">
    <div class="text">
        <h2 class="food-text1">Do You Like Tasty Food?</h2>
        <h3 class="food-text2">Stay updated with the latest new dishes on our menu, special offers and Restaurant's events!</h3>
    </div>
    <div class="food-btn">
        <input class="emailinput" type="text" placeholder="Enter your email" />
        <button class="email-btn">Subscribe</button>
    </div>
</div>
    </>
  )
}
