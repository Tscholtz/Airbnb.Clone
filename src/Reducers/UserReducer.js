import { USER_LOGIN_FAIL, USER_LOGIN_REQUEST, USER_LOGIN_SUCCESS, USER_LOGOUT} from "../Types/UserTypes";
export const userLoginReducer=(state={}, action) => {
    switch(action.type) {
        case USER_LOGIN_REQUEST:
            return {loading: true};
            case USER_LOGIN_SUCCESS:
            return {loading: false, userInfo: action.payload};
        case USER_LOGIN_FAIL:
            return {loading: false, error: action.payload};
        case USER_LOGOUT:
            return {};
        // Resetting the state to an empty object on logout
        default:
            return state;
    }
}