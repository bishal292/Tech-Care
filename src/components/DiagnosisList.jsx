
const DiagnosisList = ({ diagnosisList }) => {
  return (
    <div id="dig-list-wrapper" className="cards">
      <h2>Diagnosis List</h2>
      <div id="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Problem/Diagnosis</th>
              <th>Description</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {diagnosisList && diagnosisList.length > 0 ? (
              diagnosisList.map((diagnosis, index) => (
                <tr key={index}>
                  <td>{diagnosis?.name}</td>
                  <td>{diagnosis?.description}</td>
                  <td>{diagnosis?.status}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3">No diagnoses available</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DiagnosisList;
