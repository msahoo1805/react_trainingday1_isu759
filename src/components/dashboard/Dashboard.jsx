import Sidebar from "./Sidebar";
import MainContent from "./MainContent";
import StatusFooter from "./StatusFooter";

const Dashboard = () => {
  return (
    <div>
      <Sidebar />
      <MainContent />
      <StatusFooter />
    </div>
  );
};

export default Dashboard;