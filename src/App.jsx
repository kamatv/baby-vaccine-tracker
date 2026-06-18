
import "./App.css"
import { Home } from "@carbon/icons-react";
import { Button, Heading } from "@carbon/react";
import BabyDetails from "./components/babyDetails";
import { Link, Route, Routes } from "react-router-dom";
import HomePage from "./components/homePage";
import ViewVacineRecord from "./components/viewVacineRecord";
import VaccineDetails from "./components/VaccineDetails";

function App() {
  return (
    <div id="homeLayout" style={{ backgroundColor: "#c4cac7", height: "100%", minHeight: "100vh" }}>
      <div style={{ display: "flex" }}>
        <Button
          as={Link}
          to="/"
          kind="ghost"
          hasIconOnly
          renderIcon={Home}
          iconDescription="Home" // Mandatory for accessibility (tooltips)
          tooltipPosition="bottom"
        />

      </div>
      <Heading> BABY HEALTH RECORDS</Heading>
      {/* adding routing to the components ->baby record, vacine records, vaccine list */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/baby_details" element={<BabyDetails />} />
        <Route path="/view_baby_vacines" element={<ViewVacineRecord />} />
        <Route path="/update_vacine_list" element={<VaccineDetails />} />
      </Routes>
    </div>
  )
}

export default App
