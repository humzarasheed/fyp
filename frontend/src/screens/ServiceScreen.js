import React, { useState, useEffect, useRef } from "react";
// import services from "../services";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  Button,
  Col,
  Container,
  Form,
  Image,
  ListGroup,
  Row,
} from "react-bootstrap";
import Rating from "../components/Rating";
import Datetime from "react-datetime";
import "react-datetime/css/react-datetime.css";
import GooglePlacesAutocomplete from "react-google-autocomplete";
import DetailingExtraRow from "../components/DetailingExtraRow";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { listServiceDetails } from "../actions/serviceActions";
import Loader from "../components/Loader";
import Message from "../components/Message";
import { addToCart } from "../actions/cartActions";

function ServiceScreen() {
  let navigate = useNavigate();
  const { id } = useParams();
  // const [ service, setService ] = useState({});
  const dispatch = useDispatch();
  const serviceDetails = useSelector((state) => state.serviceDetails);
  const { loading, service, error } = serviceDetails;
  const [services, setServices] = useState([]);
  const [extras, setExtras] = useState([]);
  const [vehicleTypes, setVehicleTypes] = useState([]);
  const scrollRef = useRef(null);
  // Service Extras rows
  const [rows, setRows] = useState([""]);
  const [selectedExtras, setSelectedExtras] = useState([]);
  const [showDetailingExtras, setShowDetailingExtras] = useState(false);
  const [showAppointmentForm, setShowAppointmentForm] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [detailingLocation, setDetailingLocation] = useState(null);
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('null');

  const handlePlaceSelect = (e) => {
    var address = e.target.value;
    if (e.keyCode === 13) {
      e.preventDefault();
    }

    const geocoder = new window.google.maps.Geocoder();
    geocoder.geocode({ address: address }, (results, status) => {
      if (status === 'OK') {
        const location = results[0].geometry.location;
        setLatitude(location.lat().toFixed(4));
        setLongitude(location.lng().toFixed(4));
        setDetailingLocation(address);
      } else {
        console.error('Geocode was not successful for the following reason:', status);
      }
    });
  };

  const [buttonPosition, setButtonPosition] = useState({
    x: window.innerWidth - 200,
    y: window.innerHeight / 2 - 80,
  });

  const handleDragStart = (event) => {
    event.dataTransfer.setData("text/plain", event.target.id);
  };

  const handleDragEnd = (event) => {
    setButtonPosition({ x: event.clientX, y: event.clientY });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleDateChange = (date) => {
    setSelectedDate(date);
  };

  const handleServiceExtraChange = (index, selectedExtraId) => {
    const updatedRows = [...rows];
    updatedRows[index] = selectedExtraId;
    setRows(updatedRows);
  };

  const handleAddRow = () => {
    setRows([...rows, ""]);
  };

  const handleExtraRowChange = (selectedExtra) => {
    setSelectedExtras((prevSelectedExtras) => {
      if (selectedExtra.id) {
        return [...prevSelectedExtras, selectedExtra];
      } else {
        return prevSelectedExtras;
      }
    });
  };

  const handleDeleteExtra = (serviceId) => {
    const updatedRows = [...rows];
    setRows(updatedRows.filter((service) => service !== serviceId));
    // setSelectedExtras((prevSelectedExtras) => {
    //   return prevSelectedExtras.splice(prevSelectedExtras.indexOf(serviceId), 1);
    // });
  };

  const toggleDetailingExtras = () => {
    setShowDetailingExtras(!showDetailingExtras);
    // console.log(rows.length);
    if (showDetailingExtras && rows.length < 1) {
      handleAddRow();
    }
  };

  const handleShowAppForm = () => {
    setShowAppointmentForm(true);
    scrollToElement();
  };

  const scrollToElement = () => {
    scrollRef.current.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    dispatch(listServiceDetails(id));
    const fetchServices = async () => {
      const { data } = await axios.get("/api/services");
      setServices(data);
    };
    const fetchExtras = async () => {
      const { data } = await axios.get("/api/extras");
      setExtras(data);
    };
    const fetchVehicleTypes = async () => {
      const { data } = await axios.get("/api/vehicle_types");
      setVehicleTypes(data);
    };
    fetchServices();
    fetchExtras();
    fetchVehicleTypes();
  }, [dispatch, id]);

  const handleSaveDetails = (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    data.append('extras', JSON.stringify(selectedExtras));
    data.append('appointment_date', selectedDate.format('DD-MM-YYYY HH:mm A'));

    if(data.get('service_id')) {
      dispatch(addToCart(data));
      navigate('/login?redirect=checkout');
    }
  }

  return (
    <>
      <Container>
        <Link className="btn rounded btn-dark text-light my-3" to="/">
          Go Back
        </Link>
        {loading ? (
          <Loader />
        ) : error ? (
          <Message variant="danger">{error}</Message>
        ) : (
          <Row>
            <Col md={9}>
              <Image
                src={service?.image}
                alt={service?.name}
                fluid
                className="p-5"
              />

              <ListGroup variant="flush">
                <ListGroup.Item>
                  <h3>{service?.name}</h3>
                </ListGroup.Item>
                <ListGroup.Item>
                  <Rating
                    value={service?.rating}
                    text={` ${service?.numReviews} reviews`}
                  />
                </ListGroup.Item>
                <ListGroup.Item>
                  <h6 className="mt-2">Description</h6> {service?.description}
                </ListGroup.Item>
              </ListGroup>
            </Col>
            <Col md={3}>
              <button
                className="bookApointment neon rotateAnimation"
                id="draggableButton"
                draggable="true"
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
                style={{
                  position: "fixed",
                  left: buttonPosition.x,
                  top: buttonPosition.y,
                }}
                onClick={handleShowAppForm}
              >
                <span className="neonSpan"></span>
                <span className="neonSpan"></span>
                <span className="neonSpan"></span>
                <span className="neonSpan"></span>
                Book an <br />
                appointment <br />
                <i className="far fa-2x fa-check-circle CircleIcon"></i>
                <br />
                <small className="bottom-text">Tell us what date and</small>
                <small className="bottom-text">time</small>
                <small className="bottom-text">you prefer</small>
              </button>
            </Col>
          </Row>
        )}

        <div ref={scrollRef}>
          {showAppointmentForm && (
            <Row className="ps-3 mt-3" ref={scrollRef}>
              <Col md={6}>
                <h6 className="py-3">Appointment Details</h6>
                <Form onSubmit={handleSaveDetails}>
                  <Form.Group
                    as={Row}
                    className="mb-3"
                    controlId="formHorizontalEmail"
                  >
                    <Form.Label column className="py-0" sm={4}>
                      Service Name
                    </Form.Label>
                    <Col sm={8}>
                      <Form.Select name="service_id">
                        {services.map((s, index) => (
                          <>
                          <option
                            key={index}
                            defaultValue={service?._id === s._id}
                            value={s._id}
                          >
                            {s.name}
                          </option>
                          <Form.Control type="hidden" value={s.name} name="service_name" />
                          <Form.Control type="hidden" value={s.image} name="service_image" />
                          </>
                        ))}
                      </Form.Select>
                    </Col>
                  </Form.Group>

                  <Form.Group
                    as={Row}
                    className="mb-3"
                    controlId="formHorizontalEmail"
                  >
                    <Form.Label column className="py-0" sm={4}>
                      Vehicle Type
                    </Form.Label>
                    <Col sm={8}>
                      <Form.Select name="vehicle_type_id">
                        <option>Select Vehicle Type</option>
                        {vehicleTypes.map((type, index) => (
                          <>
                          <option key={index} value={type._id}>
                            {type.name}
                          </option>
                          <Form.Control type="hidden" value={type.name} name="vehicle_type" />
                          </>
                        ))}
                      </Form.Select>
                    </Col>
                  </Form.Group>
                  <Form.Group
                    as={Row}
                    className="mb-3"
                    controlId="formHorizontalEmail"
                  >
                    <Form.Label column className="py-0" sm={4}>
                      Date & Time
                    </Form.Label>
                    <Col sm={8}>
                      <Datetime
                        id="datetimePicker"
                        name="appointment_date"
                        inputProps={{ placeholder: "Select Date and Time" }}
                        onChange={handleDateChange}
                        value={selectedDate}
                      />
                    </Col>
                  </Form.Group>
                  <Form.Group
                    as={Row}
                    className="mb-3"
                    controlId="formHorizontalEmail"
                  >
                    <Form.Label column className="py-0" sm={4}>
                      Detailing Location
                    </Form.Label>
                    <Col sm={8}>
                      <GooglePlacesAutocomplete
                        className="form-control"
                        name="detailing_location"
                        apiKey="AIzaSyCLwLUlZEALsUUhJ0bOmuu_ciYvWnuhsCc"
                        onKeyDown={handlePlaceSelect}
                        onBlur={handlePlaceSelect}
                        autocompletionrequest={{
                          types: ["address"],
                          componentRestrictions: { country: "pk" },
                        }}
                        selectprops={{
                          placeholder: "Choose location",
                          className: "form-control",
                          id: "origin",
                        }}
                      />
                      {detailingLocation && (
                      <Row className="my-3">
                        <h6 className="text-center">Further Details</h6>
                        <Form.Group as={Col} md={6} className="mt-3" controlId="adress1">
                          <Form.Control type="text" placeholder="Address Line 1" name="address_1" />
                        </Form.Group>

                        <Form.Group as={Col} md={6} className="mt-3" controlId="address2">
                          <Form.Control type="text" placeholder="Address Line 2" name="address_2" />
                        </Form.Group>

                        <Form.Group as={Col} md={6} className="mt-3" controlId="city">
                          <Form.Control type="text" placeholder="City" name="city" />
                        </Form.Group>

                        <Form.Group as={Col} md={6} className="mt-3" controlId="code">
                          <Form.Control type="number" placeholder="Postal Code" name="postal_code" />
                        </Form.Group>
                        <Form.Group as={Col} md={6} className="mt-3" controlId="latitude">
                          <Form.Label className="fw-bold">Latitude</Form.Label>
                          <Form.Control type="text" value={latitude} readOnly name="latitude" />
                        </Form.Group>

                        <Form.Group as={Col} md={6} className="mt-3" controlId="longitude">
                          <Form.Label className="fw-bold">Longitude</Form.Label>
                          <Form.Control type="text" value={longitude} readOnly name="longitude" />
                        </Form.Group>
                      </Row>
                      )}
                    </Col>
                  </Form.Group>
                  <Form.Group as={Row} controlId="formHorizontalEmail">
                    <Col sm={8}>
                      <Form.Check
                        type="checkbox"
                        id="default-checkbox"
                        label="Add Detailing Extras"
                        checked={showDetailingExtras}
                        onChange={toggleDetailingExtras}
                      />
                    </Col>
                  </Form.Group>
                  {showDetailingExtras && (
                    <Row>
                      {rows.map((selectedExtraId, index) => (
                        <DetailingExtraRow
                          key={index}
                          extras={extras}
                          handleServiceExtraChange={(selectedExtraId) =>
                            handleServiceExtraChange(index, selectedExtraId)
                          }
                          selectedExtraId={selectedExtraId}
                          readOnly={!!selectedExtraId}
                          onExtraChange={handleExtraRowChange}
                          selectedExtras={selectedExtras}
                          showDelButton={
                            index !== rows.length - 1 ? true : false
                          }
                          onDelete={handleDeleteExtra}
                        />
                      ))}
                      <Col md={1} className="mt-3">
                        <Button
                          className="btn-secondary rounded-2 btn-sm h-75 p-2 mt-1"
                          onClick={handleAddRow}
                        >
                          <span className="fa fa-plus"></span>
                        </Button>
                      </Col>
                    </Row>
                  )}

                  <Form.Group as={Row} className="my-3 mt-5">
                    <Col sm={{ span: 12 }}>
                      <Button type="submit" className="btn btn-block">
                        Save Details
                      </Button>
                    </Col>
                  </Form.Group>
                </Form>
              </Col>
            </Row>
          )}
        </div>
      </Container>
    </>
  );
}

export default ServiceScreen;
