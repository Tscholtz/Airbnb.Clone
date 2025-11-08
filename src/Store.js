import {createStore, combineReducers, applyMiddleware} from 'redux'
import thunk from 'redux-thunk'
import { composeWithDevTools} from 'redux-devtools-extension'
import { listingListReducer} from '../src/Reducers/ListingReducers'
import { ModalReducer } from "./Reducers/ModalReducer"
import { userLoginReducer } from './Reducers/UserReducer'

const reducer = combineReducers({listingList: listingListReducer, modal: ModalReducer, userLogin: userLoginReducer});

const userInfoFromStorage = localStorage.getItem('userInfo') ? JSON.parse(localStorage.getItem('userInfo')) : null;
const initialState = {
    userLogin: {userInfo: userInfoFromStorage},
};

const middleware = [thunk];

const store = createStore (reducer, initialState, composeWithDevTools(applyMiddleware(...middleware)))

export default store;