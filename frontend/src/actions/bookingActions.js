import axios from "axios";
import { BOOKING_CREATE_FAIL, BOOKING_CREATE_REQUEST, BOOKING_CREATE_SUCCESS, BOOKING_DETAILS_FAIL, BOOKING_DETAILS_REQUEST, BOOKING_DETAILS_SUCCESS, BOOKING_LIST_USER_FAIL, BOOKING_LIST_USER_REQUEST, BOOKING_LIST_USER_SUCCESS, BOOKING_PAY_FAIL, BOOKING_PAY_REQUEST, BOOKING_PAY_SUCCESS } from "../constants/bookingConstants";

export const createBooking = (booking) => async (dispatch, getState) => {
    try {
        dispatch({
            type: BOOKING_CREATE_REQUEST
        });

        const { userLogin: { userInfo } } = getState();


        const config = {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${userInfo.token}`
            },
        };

        const { data } = await axios.post('/api/bookings', booking, config);

        dispatch({
            type: BOOKING_CREATE_SUCCESS,
            payload: data
        });

    } catch (error) {
        dispatch({
        type: BOOKING_CREATE_FAIL,
        payload:
            error.response && error.response.data.message
            ? error.response.data.message
            : error.message,
        });
    }
}

export const getBookingById = (id) => async (dispatch, getState) => {
    try {
      dispatch({ type: BOOKING_DETAILS_REQUEST });

      const { userLogin: { userInfo } } = getState();

        const config = {
            headers: {
                'Authorization': `Bearer ${userInfo.token}`
            },
        };
  
      const { data } = await axios.get(`/api/bookings/${id}`, config);
  
      dispatch({ 
          type: BOOKING_DETAILS_SUCCESS, 
          payload: data 
      });
    } catch (error) {
      dispatch({
        type: BOOKING_DETAILS_FAIL,
        payload:
          error.response && error.response.data.message
            ? error.response.data.message
            : error.message,
      });
    }
};

export const getUserBookings = () => async (dispatch, getState) => {
    try {
      dispatch({ type: BOOKING_LIST_USER_REQUEST });

      const { userLogin: { userInfo } } = getState();

        const config = {
            headers: {
                'Authorization': `Bearer ${userInfo.token}`
            },
        };
  
      const { data } = await axios.get(`/api/bookings/my-bookings`, config);
      console.log(data);
  
      dispatch({ 
          type: BOOKING_LIST_USER_SUCCESS, 
          payload: data 
      });
    } catch (error) {
      dispatch({
        type: BOOKING_LIST_USER_FAIL,
        payload:
          error.response && error.response.data.message
            ? error.response.data.message
            : error.message,
      });
    }
};

export const payForBooking = (transactionId, paymentResult) => async (dispatch, getState) => {
    try {
      dispatch({ type: BOOKING_PAY_REQUEST });

      const { userLogin: { userInfo } } = getState();

        const config = {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${userInfo.token}`
            },
        };
  
      const { data } = await axios.put(`/api/bookings/${transactionId}/pay`, paymentResult, config);
  
      dispatch({ 
          type: BOOKING_PAY_SUCCESS, 
          payload: data 
      });
    } catch (error) {
      dispatch({
        type: BOOKING_PAY_FAIL,
        payload:
          error.response && error.response.data.message
            ? error.response.data.message
            : error.message,
      });
    }
};