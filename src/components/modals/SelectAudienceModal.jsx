import { useDispatch } from "react-redux";
import { closeModal } from "../../store/modalSlice";
import { setAudience } from "../../store/campaignSlice";

import ModalWrapper from "../ModalWrapper";

function SelectAudienceModal() {
  const dispatch = useDispatch();

  const handleSelect = (audience) => {
    dispatch(setAudience(audience));

    dispatch(
      closeModal("SELECT_AUDIENCE")
    );
  };

  return (
    <ModalWrapper>
      <h2>Select Audience</h2>

      <button
        onClick={() =>
          handleSelect("Premium Users")
        }
      >
        Premium Users
      </button>

      <br />
      <br />

      <button
        onClick={() =>
          handleSelect("New Customers")
        }
      >
        New Customers
      </button>

      <br />
      <br />

      <button
        onClick={() =>
          dispatch(
            closeModal("SELECT_AUDIENCE")
          )
        }
      >
        Close
      </button>
    </ModalWrapper>
  );
}

export default SelectAudienceModal;