import downloadIcon from "../assets/download.svg";

const LabResults = ({results}) => {
  return (
    <div id="lab-res-wrapper" className="cards">
      <h2>Lab Results</h2>
      <div className="lab-result">
        {results && results.length > 0 ? (

          results.map((result, index) => (
            <div key={index} className="result-info">
              <span>{result}</span>
              <img className="icons" src={downloadIcon} alt="Download" />
            </div>
          ))
        ) : (
          <div>No lab results available</div>
        )}
      </div>
    </div>
  );
};

export default LabResults;
