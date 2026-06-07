import { useState } from "react";
import Navbar from "./Components/Navbar";
import Sidebar from "./Components/Sidebar";
import Filters from "./Components/Filters";
import Videos from "./Components/Videos";

function App() {

  const [showSidebar, setShowSidebar] = useState(true);

  return (

    <div className="h-screen overflow-auto">

      <Navbar
        showSidebar={showSidebar}
        setShowSidebar={setShowSidebar}
      />

      <div className="flex">

        <Sidebar showSidebar={showSidebar} />

        <div className=" overflow-auto">

          <Filters />
          <Videos/>

        </div>

      </div>

    </div>
  );
}

export default App;