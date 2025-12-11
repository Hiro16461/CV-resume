import PersonalInfo from './PersonalInfo';
import EducationInfo from './EducationInfo';
import ProfessionalExperience from './ProfessionalExperience';

export default function LeftContainer() {
	return (
		<div className='leftContainer'>
			<PersonalInfo />
			<EducationInfo />
			<ProfessionalExperience />
		</div>
	);
}
