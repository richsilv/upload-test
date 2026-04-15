import UploadBox from "./components/UploadBox.jsx";
import DocumentTable from "./components/DocumentTable.jsx";
import "./App.css";

function App() {
  return (
    <div className="app">
      <h1>Document Upload</h1>
      <UploadBox />
      <DocumentTable />
    </div>
  );
}

export default App;
