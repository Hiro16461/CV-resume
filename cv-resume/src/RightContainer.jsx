import CurriculumPage from './CurriculumPage';

export default function RightContainer({
	personalInfo,
	setPersonalInfo,
	educationInfo,
	setEducationInfo,
	professionalInfo,
	setProfessionalInfo,
}) {
	return (
		<div className='rightContainer'>
			<CurriculumPage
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
