import React from "react";
// import ReportGenerator from "./components/ReportGenerator";
import "./App.css";
// import TemporaryDrawer from "./components/UiDrawer/UiDrawer";
import SimpleContainer from "./components/ContainerUi/ContainerUi";

const App: React.FC = () => {
  return (
    <div className="App">
      {/* <h1>Report Generator</h1> */}
      {/* <ReportGenerator /> */}
      
      <SimpleContainer />
    </div>
  );
};

export default App;
