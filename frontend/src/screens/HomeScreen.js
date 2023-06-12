import React, { useEffect } from "react";
import { Row, Col, Container } from "react-bootstrap";
import Service from "../components/Service";
import Slider from "../components/Slider";
import { useDispatch, useSelector } from "react-redux";
import { listServices } from "../actions/serviceActions";
import Loader from "../components/Loader";
import Message from "../components/Message";

function HomeScreen() {
  const dispatch = useDispatch();

  const serviceList = useSelector((state) => state.serviceList);
  const { loading, services, error } = serviceList;

  useEffect(() => {
    dispatch(listServices());
  }, [dispatch]);

  return (
    <>
      <Slider />
      <h1 className="py-3 text-center mt-5">Our Services</h1>
      {loading ? (
        <Loader />
      ) : error ? (
        <Message variant='danger'>{error}</Message>
      ) : (
        <Container>
          <Row>
            {services?.map((service) => (
              <Col lg="4" xl="4" sm="1" md="2" key={service._id}>
                <Service service={service} />
              </Col>
            ))}
          </Row>
        </Container>
      )}
    </>
  );
}

export default HomeScreen;
