import "./App.css";
import NavBar from "./components/NavBar.jsx";
import PatientsLists from "./components/PatientsLists.jsx";
import DiagnosisHistory from "./components/DiagnosisHistory.jsx";
import PatientInformation from "./components/PatientInformation.jsx";
import LabResults from "./components/LabResults.jsx";
import { useEffect, useState } from "react";
import DiagnosisList from "./components/DiagnosisList.jsx";

function App() {
  const [PatientsListData, setPatientsListData] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [selectedPatientIndex, setSelectedPatientIndex] = useState(0);

  useEffect(() => {
    let username = "coalition";
    let password = "skills-test";
    let auth = btoa(`${username}:${password}`);

    fetch("https://fedskillstest.coalitiontechnologies.workers.dev", {
      headers: {
        Authorization: `Basic ${auth}`,
      },
    })
      .then(function (response) {
        if (response.ok) {
          return response.json();
        }
        throw response;
      })
      .then(function (data) {
        setPatientsListData(data);
        setSelectedPatient(data[0] || null);
        setSelectedPatientIndex(0);
        console.log(data);
      })
      .catch(function (error) {
        console.warn(error);
      });
  }, []);

  return (
    <>
      <div id="main">
        <NavBar />
        <div id="Hero-container">
          {PatientsListData.length > 0 ? (
            <PatientsLists patients={PatientsListData} setSelectedPatient={setSelectedPatient} chosenIdx={selectedPatientIndex} setChosenIdx={setSelectedPatientIndex} />
          ) : (
            <p>No patients found.</p>
          )}
          <div id="hero-mid">
            <DiagnosisHistory history={selectedPatient?.diagnosis_history} />
            <DiagnosisList diagnosisList={selectedPatient?.diagnostic_list} />
          </div>
          <div>
            <PatientInformation patient={selectedPatient} />
            <LabResults results={selectedPatient?.lab_results} />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
