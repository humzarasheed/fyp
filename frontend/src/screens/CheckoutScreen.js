import React, { useEffect, useState } from "react";
import { Button, Card, Col, Container, Form, Image, ListGroup, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Message from "../components/Message";
import MapContainer from "../components/MapContainer";
import { createBooking } from "../actions/bookingActions";

const CheckoutScreen = () => {
  let navigate = useNavigate();
  const dispatch = useDispatch();

  const userLogin = useSelector((state) => state.userLogin);
  const { userInfo } = userLogin;

  const cart = useSelector((state) => state.cart);
  const { cartItems } = cart;
  const { detailingLocation } = cart;
  const bookingExtras = cartItems[0]?.extras === '[]' || cartItems[0]?.extras === undefined ? [] : JSON.parse(cartItems[0]?.extras);

  // Calculate prices
  cart.servicePrice = 5000;
  cart.extrasPrice = bookingExtras.length > 0 && bookingExtras.reduce((acc, item) => acc + parseFloat(item.price), 0);
  cart.transportationFee = cart.servicePrice > 3000 ? 0 : 500 ;
  cart.remoteLocationFee = cart.servicePrice > 3000 ? 0 : 500 ;
  cart.totalPrice = Number(cart.servicePrice) + Number(cart.extrasPrice) + Number(cart.transportationFee) + Number(cart.remoteLocationFee);

  // Payment Method
  const [paymentMethod, setPaymentMethod] = useState('jazzcash');
  
  const bookingCreate = useSelector(state => state.bookingCreate);
  const { booking, success, error } = bookingCreate; 

  useEffect(() => {
    if (!userInfo) {
      navigate("/login?redirect=checkout");
    } else if (cartItems.length === 0) {
      navigate("/?=empty_cart");
    }

    if(success) {
      navigate(`/bookings/${booking._id}`)
    }
    // eslint-disable-next-line
  }, [navigate, userInfo, cartItems, success]); 

  const handleConfirmBooking = () => {
    dispatch(createBooking({
      service: cartItems[0]?.service_id,
      vehicleType: cartItems[0]?.vehicle_id,
      bookingExtras: bookingExtras.map(({
        id: extra,
        ...rest
      }) => ({
        extra,
        ...rest
      })),
      detailingLocation: detailingLocation,
      dateTime: cartItems[0]?.dateTime,
      paymentMethod: paymentMethod,
      servicePrice: cart.servicePrice,
      extrasPrice: cart.extrasPrice,
      transportationFee: cart.transportationFee,
      remoteLocationFee: cart.remoteLocationFee,
      totalPrice: cart.totalPrice
    }));
  }

  return (
    <>
      <Container>
        <Row className="mt-5">
          <Col md={8}>
            <ListGroup variant="flush">
              <ListGroup.Item className="d-flex justify-content-between">
                <div>
                  <h4>Detailing Location</h4>
                  <p>
                    <strong>Address: </strong>
                    {detailingLocation?.location} <br />
                    {detailingLocation?.address_1}, {detailingLocation?.address_2}{" "}
                    <br />
                    {detailingLocation?.city}, {detailingLocation?.postal_code}
                  </p>
                </div>
                <div>
                  <MapContainer lat={detailingLocation?.latitude} lng={detailingLocation?.longitude} />
                </div>
              </ListGroup.Item>
              <ListGroup.Item>
              <h4 className="mt-2">Service Details</h4>
              {cartItems.length === 0 ? (
                <Message>Select some service to proceed</Message>
              ) : (
                <ListGroup variant="flush">
                  {cartItems.map((item, index) => (
                    <ListGroup.Item className="ps-0 d-flex" key={index}>
                      <div className="img-thumbnail">
                        <Image
                            src={item.image}
                            alt={item.service_name}
                            fluid
                            style={{ width: '200px'}}
                        />
                      </div>
                      <div className="ms-3">
                        <div className="lh-lg"><strong>Service Name</strong> {item.service_name} </div>
                        <div className="lh-lg"><strong>Vehicle Type</strong> {item.vehicle_type} </div>
                        <div className="lh-lg"><strong>Price</strong> 5000 </div>
                      </div>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              )}
              </ListGroup.Item>
              <ListGroup.Item>
              <h4 className="mt-2">Service Extras</h4>
              {bookingExtras.length === 0 ? (
                <Message>No Extras Added</Message>
              ) : (
                <>
                <ol style={{ listStyleType: 'circle' }}>
                  {bookingExtras.map((item, index) => (
                    <li className="ps-0" key={index}>
                      <strong>{item.name}</strong> {item.price} <br />
                    </li>
                  ))}
                </ol>
                <div>
                  <strong>Extras Total </strong> {cart.extrasPrice}
                </div>
                </>
              )}
              </ListGroup.Item>
              <ListGroup.Item>
              <h4 className="mt-2">Payment Method</h4>
                <Form.Group>
                  <Form.Label as='legend'>Select Payment Method</Form.Label>
                </Form.Group>
                <Col>
                    <Form.Check type='radio' label='JazzCash' id="jazzcash" name='paymentmethod' value='jazzcash' checked onChange={(e) => setPaymentMethod(e.target.value)}></Form.Check>
                    <Form.Check type='radio' label='PayPal or Credit Card' id="paypal" name='paymentmethod' value='paypal' onChange={(e) => setPaymentMethod(e.target.value)}></Form.Check>
                </Col>
              </ListGroup.Item>
              <ListGroup.Item>
                <h4 className="mt-2">Booking Summary</h4>
                <Card>
                  <ListGroup variant="flush">
                    <ListGroup.Item>
                      <Row>
                        <Col>Service</Col>
                        <Col>{cart.servicePrice} PKR</Col>
                      </Row>
                    </ListGroup.Item>
                    <ListGroup.Item>
                      <Row>
                        <Col>Extras</Col>
                        <Col>{cart.extrasPrice} PKR</Col>
                      </Row>
                    </ListGroup.Item>
                    <ListGroup.Item>
                      <Row>
                        <Col>Transportation Fee</Col>
                        <Col>{cart.transportationFee} PKR</Col>
                      </Row>
                    </ListGroup.Item>
                    <ListGroup.Item>
                      <Row>
                        <Col>Remote Location Fee</Col>
                        <Col>{cart.remoteLocationFee} PKR</Col>
                      </Row>
                    </ListGroup.Item>
                    <ListGroup.Item>
                      <Row>
                        <Col>Total</Col>
                        <Col>{cart.totalPrice} PKR</Col>
                      </Row>
                    </ListGroup.Item>
                    <ListGroup.Item>
                      {error && <Message variant='danger'>{error}</Message>}
                    </ListGroup.Item>
                    <ListGroup.Item>
                      <Button type='button' className='btn-block' onClick={handleConfirmBooking}>Confirm Booking</Button>
                    </ListGroup.Item>
                  </ListGroup>
                </Card>
              </ListGroup.Item>
            </ListGroup>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default CheckoutScreen;
