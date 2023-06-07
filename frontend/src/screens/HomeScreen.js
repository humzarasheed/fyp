import React, { useState, useEffect } from 'react'
// import services from '../services'
import {Row, Col, Container} from 'react-bootstrap'
import Service from '../components/Service'
import Slider from '../components/Slider'
import axios from 'axios'

function HomeScreen() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    const fetchServices = async () => {
      const { data } = await axios.get('/api/services');
      setServices(data);
    }
    fetchServices();
  }, []);

  return (
    <>
     <Slider />
     <h1 className='py-3 text-center mt-5'>Our Services</h1>   
     <Container>
     <Row>
        {services.map(service => (
            <Col lg='4' xl='4' sm='1' md='2' key={service._id}>
            <Service service={service} />
            </Col>
        ) )}
     </Row>
     </Container>
    </>
  )
}

export default HomeScreen