import React, { useEffect } from "react";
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
import { getBookingById } from "../actions/bookingActions";
import Loader from "../components/Loader";

const BookingScreen = () => {
  const { id } = useParams();

  let navigate = useNavigate();
  const dispatch = useDispatch();

  const userLogin = useSelector((state) => state.userLogin);
  const { userInfo } = userLogin;

  const bookingDetails = useSelector((state) => state.bookingDetails);
  const { loading, booking, error } = bookingDetails;

  useEffect(() => {
    if (!userInfo) {
      navigate("/login?redirect=checkout");
    }
    dispatch(getBookingById(id));
  }, [navigate, userInfo, dispatch, id]);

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
