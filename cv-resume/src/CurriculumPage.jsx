import EducationInfoRight from "./EducationInfoRight";
import ProfessionalExperienceRight from "./ProfessionalExperienceRight";
import PersonalInfoRight from "./PersonalInfoRight";

export default function CurriculumPage() {
    return (
        <div className="curriculumPage">
            <PersonalInfoRight />
            <EducationInfoRight />
            <ProfessionalExperienceRight />
        </div>
    )
}