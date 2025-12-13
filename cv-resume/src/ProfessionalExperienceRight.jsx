export default function ProfessionalExperienceRight({
	professionalInfo,
	setProfessionalInfo,
}) {
	return (
		<div className='professionalExperienceRight'>
			<h3>Professional Experience</h3>
			<p>Job Title: {professionalInfo.jobTitle}</p>
			<p>Company Name: {professionalInfo.companyName}</p>
			<p>Job Description: {professionalInfo.jobDescription}</p>
			<p>Start Date: {professionalInfo.startDate}</p>
			<p>End Date: {professionalInfo.endDate}</p>
			<button className='professionalExperienceRight-edit'>EDIT</button>
			<button
				className='professionalExperienceRight-delete'
				onClick={() => setProfessionalInfo('')}
			>
				DELETE
			</button>
		</div>
	);
}
