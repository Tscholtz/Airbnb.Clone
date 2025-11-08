import React from 'react'
import { useSelector, useDispatch} from 'react-redux'
import { openModal} from '../Action/ModalAction'
import "./Modal.css"

const Modal = () => {
  const dispatch = useDispatch();
  const modal= useSelector((state) => state.modal);
  const { openClose, content } = modal;

  let modalInLineStyle;

  if (openClose === 'open') {
    modalInLineStyle = {
      display: 'block',
      opacity: 1,
      transition: 'opacity 0.3s ease-in-out'
    };
  } else {
    modalInLineStyle = {
      display: 'none',
      opacity: 0,
      transition: 'opacity 0.3s ease-in-out'
    };
  }
  const closeModalHandler =() =>{
    dispatch (openModal('close', ''));
  };
  return (
    <div className="site-modal" style={modalInLineStyle}>
      <div className="modal__content">
       <div className="col right">
        <span onClick={closeModalHandler} className="close">
          &times;
        </span>
       </div>
       <div>{content}</div>
      </div>
    </div>
  )
}

export default Modal
