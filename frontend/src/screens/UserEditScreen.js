import React, { useEffect, useState } from "react";
import FormContainer from "../components/FormContainer";
import { Button, Form } from "react-bootstrap";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getUserDetails, updateUser } from "../actions/userActions";
import Message from "../components/Message";
import Loader from "../components/Loader";
import { USER_UPDATE_RESET } from "../constants/userConstants";

function UserEditScreen() {
  let navigate = useNavigate();
  
  const { id } = useParams();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState();

  const dispatch = useDispatch();

  const userDetails = useSelector((state) => state.userDetails);
  const { loading, error, user } = userDetails;

  const userUpdate = useSelector((state) => state.userUpdate);
  const { loading:updateLoading, error:updateError, success:updateSuccess } = userUpdate;

  useEffect(() => {
    if(updateSuccess) {
        dispatch({ type: USER_UPDATE_RESET });
        navigate('/admin/users');
    } else {
        if(!user.name || user._id !== id) {
            dispatch(getUserDetails(id));
        } else {
            setName(user.name);
            setEmail(user.email);
            setPhone(user.phone);
            // setPassword('user.password');
        }
    }
  }, [dispatch, user, id, updateSuccess, navigate]);

  const submitHandler = (e) => {
    e.preventDefault();
    // if (password !== confirmPassword) {
    //   setMessage("Passwords do not match!");
    // } else {
      setMessage(null);
      dispatch(updateUser({_id: id, name, email, phone}));
    // }
  };

  return (
    <FormContainer>
      <Link className="btn rounded btn-dark text-light my-3" to="/admin/users">
        Go Back
      </Link>
      <h1>Edit User</h1>
      {message && <Message variant="danger">{message}</Message>}
      {error && <Message variant="danger">{error}</Message>}
      {loading && <Loader />}
      {updateError && <Message variant="danger">{updateError}</Message>}
      {updateLoading && <Loader />}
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

        <Form.Group controlId="phone" className="mt-3">
          <Form.Label className="fw-semibold">Mobile No: </Form.Label>
          <Form.Control
            type="number"
            placeholder="Enter Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          ></Form.Control>
        </Form.Group>

        {/* <Form.Group controlId="password" className="mt-3">
          <Form.Label className="fw-semibold">Password: </Form.Label>
          <Form.Control
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          ></Form.Control>
        </Form.Group>

        <Form.Group controlId="confirmPassword" className="mt-3">
          <Form.Label className="fw-semibold">Confirm Password: </Form.Label>
          <Form.Control
            type="password"
            placeholder="Re Enter Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          ></Form.Control>
        </Form.Group> */}

        <Button type="submit" className="mt-4 btn rounded btn-dark text-light">
          Update
        </Button>
      </Form>
    </FormContainer>
  );
}

export default UserEditScreen;
