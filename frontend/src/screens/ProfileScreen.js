import React, { useEffect, useState } from "react";
import { Button, Col, Container, Form, Row, Table } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getUserDetails, updateUserProfile } from "../actions/userActions";
import Message from "../components/Message";
import Loader from "../components/Loader";
import { getUserBookings } from "../actions/bookingActions";
import { LinkContainer } from "react-router-bootstrap";
import moment from "moment";

function ProfileScreen() {
  let navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState();

  const dispatch = useDispatch();

  const userLogin = useSelector((state) => state.userLogin);
  const { userInfo } = userLogin;

  const userDetails = useSelector((state) => state.userDetails);
  const { loading, error, user } = userDetails;

  const updateProfile = useSelector((state) => state.updateProfile);
  const { success } = updateProfile;

  const userBookings = useSelector((state) => state.userBookings);
  const {
    loading: bookingLoading,
    bookings,
    error: bookingError,
  } = userBookings;

  useEffect(() => {
    if (!userInfo) {
      navigate("/login");
    } else {
      if (!user.name) {
        dispatch(getUserDetails("profile"));
        dispatch(getUserBookings());
      } else {
        setName(user.name);
        setEmail(user.email);
      }
    }
  }, [navigate, userInfo, dispatch, user]);

  const submitHandler = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setMessage("Passwords do not match!");
    } else {
      setMessage(null);
      dispatch(updateUserProfile({ id: user._id, name, email, password }));
    }
  };

  return (
    <Container>
      <Row className="mt-5">
        <Col md={4}>
          <h2>User Profile</h2>
          {message && <Message variant="danger">{message}</Message>}
          {error && <Message variant="danger">{error}</Message>}
          {success && (
            <Message variant="success">Profile Updated Successfully!</Message>
          )}
          {loading && <Loader />}
          <Form onSubmit={submitHandler} className="mt-5">
            <Form.Group controlId="name">
              <Form.Label className="fw-semibold">Full Name: </Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              ></Form.Control>
            </Form.Group>

            <Form.Group controlId="email" className="mt-3">
              <Form.Label className="fw-semibold">Email Address: </Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              ></Form.Control>
            </Form.Group>

            <Form.Group controlId="password" className="mt-3">
              <Form.Label className="fw-semibold">Password: </Form.Label>
              <Form.Control
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              ></Form.Control>
            </Form.Group>

            <Form.Group controlId="confirmPassword" className="mt-3">
              <Form.Label className="fw-semibold">
                Confirm Password:{" "}
              </Form.Label>
              <Form.Control
                type="password"
                placeholder="Re Enter Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              ></Form.Control>
            </Form.Group>

            <Button type="submit" variant="primary" className="mt-4">
              Update
            </Button>
          </Form>
        </Col>
        <Col md={8}>
          <h2>My Bookings</h2>
          {bookingLoading ? (
            <Loader />
          ) : bookingError ? (
            <Message variant="danger">{bookingError}</Message>
          ) : (
            <Table striped bordered hover responsive className="table-sm">
              <thead className="text-center text-bg-dark">
                <tr>
                  {/* <th>ID</th> */}
                  <th>Sr. No</th>
                  <th>Service</th>
                  <th>Date Time</th>
                  <th>Location</th>
                  <th>Total Price</th>
                  <th>Payment Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking, index) => (
                  <tr key={booking._id}>
                    {/* <td className="p-2">{booking._id}</td> */}
                    <td className="p-2">{index + 1}</td>
                    <td className="p-2">{booking.service?.name}</td>
                    <td className="p-2">{moment(booking.createdAt).format('MMMM d, YYYY h:mma')}</td>
                    <td className="p-2">{booking.detailingLocation.location}</td>
                    <td className="p-2">{booking.totalPrice}</td>
                    <td className="p-2">{booking.transaction?.isPaid ? 'Paid' : 'Not Paid'}</td>
                    <td className="p-2">
                      <LinkContainer to={`/bookings/${booking._id}`}>
                        <Button className="btn-sm btn-dark text-light">
                          View Details
                        </Button>
                      </LinkContainer>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Col>
      </Row>
    </Container>
  );
}

export default ProfileScreen;
