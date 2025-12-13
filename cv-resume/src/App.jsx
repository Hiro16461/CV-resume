import './App.css';
import LeftContainer from './LeftContainer';
import RightContainer from './RightContainer';
import { useState } from 'react';

function App() {
	const [personalInfo, setPersonalInfo] = useState({
		name: '',
		email: '',
		phoneNumber: '',
	});

	const [educationInfo, setEducationInfo] = useState({
		schoolName: '',
		degree: '',
		studyDate: '',
	});

	const [professionalInfo, setProfessionalInfo] = useState({
		jobTitle: '',
		companyName: '',
		jobDescription: '',
		startDate: '',
		endDate: '',
	});

	return (
		<div className='app'>
			<LeftContainer
				personalInfo={personalInfo}
				setPersonalInfo={setPersonalInfo}
				educationInfo={educationInfo}
				setEducationInfo={setEducationInfo}
				professionalInfo={professionalInfo}
				setProfessionalInfo={setProfessionalInfo}
			/>
			<RightContainer
				personalInfo={personalInfo}
				setPersonalInfo={setPersonalInfo}
				educationInfo={educationInfo}
				setEducationInfo={setEducationInfo}
				professionalInfo={professionalInfo}
				setProfessionalInfo={setProfessionalInfo}
			/>
		</div>
	);
}

export default App;
