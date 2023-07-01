import React, { useEffect, useState } from "react";
import {
  Button,
  Card,
  Col,
  Container,
  Form,
  Image,
  ListGroup,
  Row,
} from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import Message from "../components/Message";
import MapContainer from "../components/MapContainer";
import { getBookingById, payForBooking } from "../actions/bookingActions";
import Loader from "../components/Loader";
import { PayPalButton } from "react-paypal-button-v2";
import axios from "axios";
import { BOOKING_PAY_RESET } from "../constants/bookingConstants";

const BookingScreen = () => {
  const { id } = useParams();

  let navigate = useNavigate();
  const dispatch = useDispatch();

  const [sdkReady, setSdkReady] = useState(false);

  const userLogin = useSelector((state) => state.userLogin);
  const { userInfo } = userLogin;

  const bookingDetails = useSelector((state) => state.bookingDetails);
  const { loading, booking, error } = bookingDetails;

  const bookingPay = useSelector((state) => state.bookingPay);
  const { loading:payLoading, success:paySuccess } = bookingPay;

  useEffect(() => {
    if (!userInfo) {
      navigate("/login?redirect=checkout");
    }
    const addPaypalScript = async () => {
      const { data } = await axios.get("/api/config/paypal");
      const script = document.createElement('script');
      script.type = 'text/javascript';
      script.src = `https://www.paypal.com/sdk/js?client-id=${data}`;
      script.async = true;
      script.onload = () => {
        setSdkReady(true);
      }
      document.body.appendChild(script);
    }
    if(!booking || paySuccess) {
      dispatch({ type: BOOKING_PAY_RESET });
      dispatch(getBookingById(id));
    } else if(!booking?.transaction?.isPaid) {
      if(!window.paypal) {
        addPaypalScript();
      } else {
        setSdkReady(true);
      }
    }
  }, [navigate, userInfo, dispatch, id, paySuccess, booking]);

  const successPaymentHandler = (paymentResult) => {
    console.log(paymentResult);
    dispatch(payForBooking(booking?.transaction?._id, paymentResult))
  }

  return loading ? (
    <Loader />
  ) : error ? (
    <Message variant="danger">{error}</Message>
  ) : (
    <>
      <Container>
        <h1 className="mt-2">Booking: {booking._id}</h1>
        <Row className="mt-5">
          <Col md={8}>
            <ListGroup variant="flush">
              <ListGroup.Item className="d-flex justify-content-between">
                <div>
                  <h4>Detailing Location</h4>
                  <strong>Name: </strong> {booking?.user?.name}<br />
                  <strong>Email: </strong> <a href={`mailto:${booking?.user?.email}`}>{booking?.user?.email}</a><br />
                  <strong>Phone Number: </strong> <a href={`mailto:${booking?.user?.phone}`}>{booking?.user?.phone}</a><br />
                  <p className="mt-2">
                    <strong>Address: </strong>
                    {booking?.detailingLocation?.location} <br />
                    {booking?.detailingLocation?.address_1},{" "}
                    {booking?.detailingLocation?.address_2} <br />
                    {booking?.detailingLocation?.city}, {booking?.detailingLocation?.postal_code}
                  </p>
                </div>
                <div>
                  <MapContainer
                    lat={booking?.detailingLocation?.latitude}
                    lng={booking?.detailingLocation?.longitude}
                  />
                </div>
              </ListGroup.Item>
              <ListGroup.Item>
                <h4 className="mt-2">Service Details</h4>
                <ListGroup variant="flush">
                  <ListGroup.Item className="ps-0 d-flex">
                    <div className="img-thumbnail">
                      <Image
                        src={booking.service.image}
                        alt={booking.service.name}
                        fluid
                        style={{ width: "200px" }}
                      />
                    </div>
                    <div className="ms-3">
                      <div className="lh-lg">
                        <strong>Service Name</strong> {booking.service.name}{" "}
                      </div>
                      <div className="lh-lg">
                        <strong>Vehicle Type</strong> {booking.vehicleType.name}{" "}
                      </div>
                      <div className="lh-lg">
                        <strong>Price</strong> {booking.servicePrice}{" "}
                      </div>
                    </div>
                  </ListGroup.Item>
                </ListGroup>
              </ListGroup.Item>
              <ListGroup.Item>
                <h4 className="mt-2">Service Extras</h4>
                {booking?.bookingExtras?.length === 0 ? (
                  <Message>No Extras Added</Message>
                ) : (
                  <>
                    <ol style={{ listStyleType: "circle" }}>
                      {booking?.bookingExtras.map((item, index) => (
                        <li className="ps-0" key={index}>
                          <strong>{item.name}</strong> {item.price} <br />
                        </li>
                      ))}
                    </ol>
                    <div>
                      <strong>Extras Total </strong> {booking.extrasPrice}
                    </div>
                  </>
                )}
              </ListGroup.Item>
              <ListGroup.Item>
                <h4 className="mt-2">Payment Method</h4>
                <p>
                  <strong>Method: </strong>
                  {booking?.transaction?.paymentMethod}
                </p>
                {booking?.transaction?.isPaid ? <Message variant='success'>Paid</Message> : <Message variant='danger'>Not Paid</Message>}
              </ListGroup.Item>
              <ListGroup.Item>
                <h4 className="mt-2">Booking Summary</h4>
                <Card>
                  <ListGroup variant="flush">
                    <ListGroup.Item>
                      <Row>
                        <Col>Service</Col>
                        <Col>{booking.servicePrice} PKR</Col>
                      </Row>
                    </ListGroup.Item>
                    <ListGroup.Item>
                      <Row>
                        <Col>Extras</Col>
                        <Col>{booking.extrasPrice} PKR</Col>
                      </Row>
                    </ListGroup.Item>
                    <ListGroup.Item>
                      <Row>
                        <Col>Transportation Fee</Col>
                        <Col>{booking.transportationFee} PKR</Col>
                      </Row>
                    </ListGroup.Item>
                    <ListGroup.Item>
                      <Row>
                        <Col>Remote Location Fee</Col>
                        <Col>{booking.remoteLocationFee} PKR</Col>
                      </Row>
                    </ListGroup.Item>
                    <ListGroup.Item>
                      <Row>
                        <Col>Total</Col>
                        <Col>{booking.totalPrice} PKR</Col>
                      </Row>
                    </ListGroup.Item>
                    {!booking?.transaction?.isPaid && (
                      <ListGroup.Item>
                        {payLoading && <Loader />}
                        {!sdkReady ? (<Loader />) : (
                          <PayPalButton amount={booking.totalPrice} onSuccess={successPaymentHandler} />
                        )}
                      </ListGroup.Item>
                    )}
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

export default BookingScreen;
