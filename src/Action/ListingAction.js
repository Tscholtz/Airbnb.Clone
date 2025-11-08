import {
    LISTING_LIST_REQUEST,
    LISTING_LIST_SUCCESS,
    LISTING_LIST_FAIL,
} from "../Types/ListingTypes"
//import axios from 'axios'

export const listListing = () => async (dispatch) =>{
    try {
        dispatch({type: LISTING_LIST_REQUEST});
        const data = [{ title: "Test Listing", price: 100 }]; // mock data
        dispatch({ type: LISTING_LIST_SUCCESS, payload: data });

        //const {data} =await axios.get('http://localhost:3000/listings')

        dispatch({type: LISTING_LIST_SUCCESS, payload: data})
    } catch (error) {
        dispatch ({type: LISTING_LIST_FAIL, payload: error})
    }
}