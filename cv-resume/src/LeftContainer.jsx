import PersonalInfo from './PersonalInfo';
import EducationInfo from './EducationInfo';
import ProfessionalExperience from './ProfessionalExperience';

export default function LeftContainer({
	personalInfo,
	setPersonalInfo,
	educationInfo,
	setEducationInfo,
	professionalInfo,
	setProfessionalInfo,
}) {
	return (
		<div className='leftContainer'>
			<PersonalInfo
				personalInfo={personalInfo}
				setPersonalInfo={setPersonalInfo}
			/>
			<EducationInfo
				educationInfo={educationInfo}
				setEducationInfo={setEducationInfo}
			/>
			<ProfessionalExperience
				professionalInfo={professionalInfo}
				setProfessionalInfo={setProfessionalInfo}
			/>
		</div>
	);
}
