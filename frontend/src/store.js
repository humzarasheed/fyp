import { createStore, combineReducers, applyMiddleware } from 'redux';
import { composeWithDevTools } from 'redux-devtools-extension';
import thunk from 'redux-thunk';
import { serviceDetailsReducer, serviceListReducer } from './reducers/serviceReducers';
import { cartReducer } from './reducers/cartReducers';
import { userDetailsReducer, userListReducer, userLoginReducer, userRegisterReducer, userUpdateProfileReducer } from './reducers/userReducers';
import { bookingCreateReducer, bookingDetailsReducer, bookingPayReducer, userBookingsReducer } from './reducers/bookingReducers';

const reducer = combineReducers({
    serviceList: serviceListReducer,
    serviceDetails: serviceDetailsReducer,
    cart: cartReducer,
    userLogin: userLoginReducer,
    userRegister: userRegisterReducer,
    userDetails: userDetailsReducer,
    updateProfile: userUpdateProfileReducer,
    bookingCreate: bookingCreateReducer,
    bookingDetails: bookingDetailsReducer,
    bookingPay: bookingPayReducer,
    userBookings: userBookingsReducer,
    usersList: userListReducer
});

const cartItemsFromLocalStorage = localStorage.getItem('cartItems') ? JSON.parse(localStorage.getItem('cartItems')) : [];
const detailingLocationFromLocalStorage = localStorage.getItem('detailingLocation') ? JSON.parse(localStorage.getItem('detailingLocation')) : null;
const userInfoFromLocalStorage = localStorage.getItem('userInfo') ? JSON.parse(localStorage.getItem('userInfo')) : null;

const initialState = {
    cart: {
        cartItems: cartItemsFromLocalStorage,
        detailingLocation: detailingLocationFromLocalStorage
    },
    userLogin: { userInfo: userInfoFromLocalStorage },
};

const middleware = [thunk];

const store = createStore(reducer, initialState, composeWithDevTools(applyMiddleware(...middleware)));

export default store;