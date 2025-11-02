import birthIcon from '../assets/BirthIcon.svg'
import male from '../assets/MaleIcon.svg'
import female from '../assets/FemaleIcon.svg'
import phone from '../assets/PhoneIcon.svg'
import insurance from '../assets/InsuranceIcon.svg'

const PatientInformation = ({patient}) => {
  return (
    <div id='pat-info-wrapper' className='cards'>

      <div id='pat-img-container'>
        <img src={patient?.profile_picture} className='large-img' alt="Patient" />
      </div>

      <h3 id='pat-name'>{patient?.name}</h3>


      <div id='pat-details-container'>
        <div className="details">
          <img src={birthIcon} className='med-icons' alt="" />
          <div>
            <div className='details-title'>Date Of Birth</div>
            <div className='bold details-dets'>{patient?.date_of_birth}</div>
          </div>
        </div>
        
        <div className="details">
          <img src={patient?.gender === "Female" ? female : male} className='med-icons' alt="" />
          <div>
            <div className='details-title'>Gender</div>
            <div className='bold details-dets'>{patient?.gender}</div>
          </div>
        </div>
        <div className="details">
          <img src={phone} className='med-icons' alt="" />
          <div>
            <div className='details-title'>Contact</div>
            <div className='bold details-dets'>{patient?.phone_number}</div>
          </div>
        </div>
        <div className="details">
          <img src={phone} className='med-icons' alt="" />
          <div>
            <div className='details-title'>Emergency Contact</div>
            <div className='bold details-dets'>{patient?.emergency_contact}</div>
          </div>
        </div>
        <div className="details">
          <img src={insurance} className='med-icons' alt="" />
          <div>
            <div className='details-title'>Insurance</div>
            <div className='bold details-dets'>{patient?.insurance_type}</div>
          </div>
        </div>

      </div>

      <div className="grid-center">
        <button className='primary-btn'>Show All Information</button>
      </div>
    </div>
  )
}

export default PatientInformation