import "../styles/modal.css";


function ModalWrapper({ children }) {
  return (
    <div className="overlay">
      <div className="modal-box">
        {children}
      </div>
    </div>
  );
}

export default ModalWrapper;