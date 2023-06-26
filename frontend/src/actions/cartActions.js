import axios from "axios"
import { CART_ADD_DETAILING_LOCATION, CART_ADD_SERVICE } from "../constants/cartConstants";

export const addToCart = (data) => async (dispatch, getState) => {
    // const { data } = await axios.get(`/api/services/${data.service_id}`);

    dispatch({
        type: CART_ADD_DETAILING_LOCATION,
        payload: {
            location: data.get('detailing_location'),
            address_1: data.get('address_1'),
            address_2: data.get('address_2'),
            city: data.get('city'),
            postal_code: data.get('postal_code'),
            latitude: data.get('latitude'),
            longitude: data.get('longitude'),
        }
    });

    dispatch({ 
        type: CART_ADD_SERVICE,
        payload: {
            service_id: data.get('service_id'),
            service_name: data.get('service_name'),
            image: data.get('service_image'),
            vehicle_id: data.get('vehicle_type_id'),
            vehicle_type: data.get('vehicle_type'),
            dateTime: data.get('appointment_date'),
            extras: data.get('extras'),
            user: data.get('user_id')
        }
    });

    localStorage.setItem('cartItems', JSON.stringify(getState().cart.cartItems))
    localStorage.setItem('detailingLocation', JSON.stringify(getState().cart.detailingLocation))

}