import { CART_ADD_DETAILING_LOCATION, CART_ADD_SERVICE, CART_REMOVE_SERVICE } from "../constants/cartConstants";

export const cartReducer = (state = { cartItems: [] }, action) => {
    switch(action.type) {
        case CART_ADD_SERVICE: 
            const item = action.payload;

            const serviceExists = state.cartItems.find(singleItem => singleItem.service === item.service);

            if(serviceExists) {
                return {
                    ...state,
                    cartItems: state.cartItems.map(x=> x.service === serviceExists.service ? item : x)
                }
            } else {
                return {
                    ...state,
                    cartItems: [...state.cartItems, item]
                }
            }
        case CART_ADD_DETAILING_LOCATION: 
            return {
                ...state,
                detailingLocation: action.payload
            }
        default:
            return state;
    }
}