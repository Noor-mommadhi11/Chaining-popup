import { useSelector } from "react-redux";
import WarningModal from "./modals/WarningModal";

import CreateCampaignModal from "./modals/CreateCampaignModal";
import SelectAudienceModal from "./modals/SelectAudienceModal";

function ModalManager() {
  const modals = useSelector(
    (state) => state.modal.modals
  );

  return (
    <>
      {modals.map((modal, index) => {
        switch (modal.id) {

          case "CREATE_CAMPAIGN":
            return (
              <CreateCampaignModal
                key={index}
              />
            );

          case "SELECT_AUDIENCE":
            return (
              <SelectAudienceModal
                key={index}
              />
              
            );
            case "EXIT_WARNING":
  return (
    <WarningModal
      key={index}
    />
  );

          default:
            return null;
        }
      })}
    </>
  );
}

export default ModalManager;