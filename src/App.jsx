import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Dashboard from "./components/dashboard/Dashboard";
import UserGateway from "./components/user/UserGateway";
import Button from "./components/common/Button";


function App() {
  return (
    <div>
      <Navbar />

      <Button label="Click Me" />

      <Dashboard />

      <UserGateway />

      <Footer />
    </div>
  );
}

export default App;