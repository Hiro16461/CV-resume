import EducationInfoRight from './EducationInfoRight';
import ProfessionalExperienceRight from './ProfessionalExperienceRight';
import PersonalInfoRight from './PersonalInfoRight';

export default function CurriculumPage({
	personalInfo,
	setPersonalInfo,
	educationInfo,
	setEducationInfo,
	professionalInfo,
	setProfessionalInfo,
}) {
	return (
		<div className='curriculumPage'>
			<PersonalInfoRight
				personalInfo={personalInfo}
				setPersonalInfo={setPersonalInfo}
			/>
			<EducationInfoRight
				educationInfo={educationInfo}
				setEducationInfo={setEducationInfo}
			/>
			<ProfessionalExperienceRight
				professionalInfo={professionalInfo}
				setProfessionalInfo={setProfessionalInfo}
			/>
		</div>
	);
}
