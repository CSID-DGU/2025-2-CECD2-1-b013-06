import React from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";

import ApiTest from "./pages/ApiTest/ApiTest";
import SearchCard from "./components/common/SearchCard/SearchCard";
import AutobioViewer from "./pages/AutobioViewer/AutobioViewer";
import AutobioViewerLayout from "./pages/AutobioViewer/AutobioViewerLayout/AutobioViewerLayout";
import Timeline from "./pages/AutobioViewer/AutobioTimeline/TimelineLayout";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ApiTest />} />
        <Route path="/search" element={<SearchCard />} />
        <Route path="/view" element={<AutobioViewer />} />
        <Route path="/viewer" element={<AutobioViewerLayout />} />
        <Route path="/timeline" element={<Timeline />} />
      </Routes>
    </Router>
  );
}

export default App;