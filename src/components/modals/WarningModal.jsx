import { useDispatch } from "react-redux";
import { closeModal } from "../../store/modalSlice";
import { resetCampaign } from "../../store/campaignSlice";

import ModalWrapper from "../ModalWrapper";

function WarningModal() {
  const dispatch = useDispatch();

  const handleYes = () => {
    dispatch(resetCampaign());
    dispatch(closeModal("CREATE_CAMPAIGN"));
  };

  const handleNo = () => {
    dispatch(closeModal("EXIT_WARNING"));
  };

  return (
    <ModalWrapper>
      <h2>Warning</h2>

      <p>You have unsaved changes.</p>

      <p>Are you sure you want to exit?</p>

      <div
        style={{
          display: "flex",
          gap: "10px",
          marginTop: "20px",
        }}
      >
        <button onClick={handleYes}>
          Yes
        </button>

        <button onClick={handleNo}>
          No
        </button>
      </div>
    </ModalWrapper>
  );
}

export default WarningModal;