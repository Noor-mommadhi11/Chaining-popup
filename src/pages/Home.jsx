import { useDispatch, useSelector } from "react-redux";
import { openModal } from "../store/modalSlice";
import "../styles/home.css";

function Home() {
  const dispatch = useDispatch();

  const campaigns = useSelector(
    (state) => state.campaign.campaigns
  );

  const handleOpenModal = () => {
    dispatch(
      openModal({
        id: "CREATE_CAMPAIGN",
        parentId: null,
        props: {},
      })
    );
  };

  return (
    <div className="home-container">

      <div className="home-header">
  <div>
    <h1 className="home-title">
      Campaign Management Dashboard
    </h1>

    <p className="home-subtitle">
      Create, track and manage marketing campaigns efficiently.
    </p>
  </div>

  <button
    className="create-btn"
    onClick={handleOpenModal}
  >
    + New Campaign
  </button>
</div>

      {campaigns.length === 0 ? (
        <div className="welcome-card">
          <h2>Marketing Campaign Workspace</h2>

          <p>
            Create, manage and monitor campaign activities
            through a centralized workflow dashboard.
          </p>

          <div className="stats-grid">
            <div className="stat-card">
              <h3>0</h3>
              <span>Total Campaigns</span>
            </div>

            <div className="stat-card">
              <h3>0</h3>
              <span>Active Campaigns</span>
            </div>

            <div className="stat-card">
              <h3>0</h3>
              <span>Target Audiences</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="campaign-grid">
          {campaigns.map((campaign) => (
            <div
              key={campaign.id}
              className="campaign-card"
            >
              <div className="campaign-status">
                Active
              </div>

              <h3>{campaign.campaignName}</h3>

              <p>
                Target Audience: {campaign.audience}
              </p>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

export default Home;