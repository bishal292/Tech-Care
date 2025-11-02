import search from "../assets/search.svg";
import more from "../assets/more_horizontal.svg";

const PatientsLists = ({ patients, setSelectedPatient , chosenIdx, setChosenIdx }) => {
  const handlePatientClick = (patient, index) => {
    setSelectedPatient(patient);
    setChosenIdx(index);
  };
  return (
    <div id="patientList-container" className="cards">
      <div className="pat-nav bold">
        <h3>Patients</h3>
        <div>
          <img src={search} alt="search" />
        </div>
      </div>

      <div id="patients-table">
        {patients.map((patient, index) => (
          <div key={index} className={`pat-info ${chosenIdx === index ? "active2" : ""}`} onClick={() => handlePatientClick(patient, index)}>
            <div className="pat-info-left">
              <img className="mini-img" src={patient?.profile_picture} alt="" />
              <div>
                <div className="bold">{patient?.name}</div>
                <div className="fade">{patient?.gender}, {patient?.age}</div>
              </div>
            </div>
            <div className="icon">
              <img src={more} alt="" />
            </div>
          </div>
        ))}
        ;
      </div>
    </div>
  );
};

export default PatientsLists;
