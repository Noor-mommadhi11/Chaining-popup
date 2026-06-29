import { useDispatch, useSelector } from "react-redux";

import {
  openModal,
  closeModal,
} from "../../store/modalSlice";

import {
  setCampaignName,
  setUnsavedChanges,
  saveCampaign,
} from "../../store/campaignSlice";

import ModalWrapper from "../ModalWrapper";

function CreateCampaignModal() {
  const dispatch = useDispatch();

  const campaignName = useSelector(
    (state) => state.campaign.campaignName
  );

  const audience = useSelector(
    (state) => state.campaign.audience
  );

  const hasUnsavedChanges = useSelector(
    (state) => state.campaign.hasUnsavedChanges
  );

  const handleAudienceModal = () => {
    dispatch(
      openModal({
        id: "SELECT_AUDIENCE",
        parentId: "CREATE_CAMPAIGN",
        props: {},
      })
    );
  };

  const handleClose = () => {
    if (hasUnsavedChanges) {
      dispatch(
        openModal({
          id: "EXIT_WARNING",
          parentId: "CREATE_CAMPAIGN",
        })
      );
    } else {
      dispatch(
        closeModal("CREATE_CAMPAIGN")
      );
    }
  };

const handleSave = () => {
  dispatch(saveCampaign());

  dispatch(
    closeModal("CREATE_CAMPAIGN")
  );
};
  return (
    <ModalWrapper>
      <h2>Create Campaign</h2>

      <input
        type="text"
        placeholder="Campaign Name"
        value={campaignName}
        onChange={(e) => {
          dispatch(
            setCampaignName(e.target.value)
          );

          dispatch(
            setUnsavedChanges(true)
          );
        }}
      />

      <p className="audience-text">
        Selected Audience:
        {" "}
        <strong>
          {audience || "Not Selected"}
        </strong>
      </p>

      <button onClick={handleAudienceModal}>
        Select Audience
      </button>

      <br />
      <br />

      <button onClick={handleSave}>
  Save
</button>

      <button onClick={handleClose}>
        Close
      </button>
    </ModalWrapper>
  );
}

export default CreateCampaignModal;