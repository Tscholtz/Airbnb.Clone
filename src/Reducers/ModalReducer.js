import { OPEN_MODAL } from '../Types/ModalTypes';

const initialState = {
  openClose: "close",
  content: ""
};

export const ModalReducer = (state = initialState, action) => {
  switch (action.type) {
    case OPEN_MODAL:
      return {
        ...state,
        ...action.payload
      };
    default:
      return state;
  }
};
