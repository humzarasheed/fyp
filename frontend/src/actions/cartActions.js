import axios from "axios"
import { CART_ADD_SERVICE } from "../constants/cartConstants";

export const addToCart = (data) => async (dispatch, getState) => {
    // const { data } = await axios.get(`/api/services/${data.service_id}`);

    dispatch({ 
        type: CART_ADD_SERVICE,
        payload: {
            service: data.get('service_id'),
            vehicle: data.get('vehicle_type_id'),
            dateTime: data.get('appointment_date'),
            detailingLocation: {
                location: data.get('detailing_location'),
                address_1: data.get('address_1'),
                address_2: data.get('address_2'),
                city: data.get('city'),
                postal_code: data.get('postal_code'),
                latitude: data.get('latitude'),
                longitude: data.get('longitude'),
            },
            extras: data.get('extras'),
            user: data.get('user_id')
        }
    });

    localStorage.setItem('cartItems', JSON.stringify(getState().cart.cartItems))

}