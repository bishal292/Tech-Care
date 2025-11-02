import React from "react";
import BloodPressureChart from "./BloodPressureChart";
import heartBPM from "../assets/HeartBPM.svg";
import temperature from "../assets/temperature.svg";
import respiration from "../assets/respiratoryRate.svg";

const DiagnosisHistory = ({ history }) => {
  console.log("Diagnosis History:", history);
  return (
    <div id="dig-his-wrapper" className="cards">
      <h2>Diagnosis History</h2>
      {history && history.length > 0 ? (
        <>
          <BloodPressureChart records={history} />
          <div id="misc-det-container">

            <div className="cards-diag resp">
              <img
                className="dig-img"
                src={respiration}
                alt="Respiration Rate"
              />
              <p className="title">Respiratory Rate</p>
              <h3 className="dign-value">
                {history[0]?.respiratory_rate?.value} bpm
              </h3>
              <span>{history[0]?.respiratory_rate?.levels}</span>
            </div>

            <div className="cards-diag temp">
              <img className="dig-img" src={temperature} alt="Temperature" />
              <p className="title">Temperature</p>
              <h3 className="dign-value">
                {history[0]?.temperature?.value} °C
              </h3>
              <span>{history[0]?.temperature?.levels}</span>
            </div>

            <div className="cards-diag pulse">
              <img className="dig-img" src={heartBPM} alt="Heart BPM" />
              <p className="title">Heart Rate</p>
              <h3 className="dign-value">
                {history[0]?.heart_rate?.value} bpm
              </h3>
              <span>{history[0]?.heart_rate?.levels}</span>
            </div>
          </div>
        </>
      ) : (
        <p>No diagnosis history available</p>
      )}
    </div>
  );
};

export default DiagnosisHistory;
