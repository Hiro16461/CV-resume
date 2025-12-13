export default function EducationInfoRight({
	educationInfo,
	setEducationInfo,
}) {
	return (
		<div className='educationInfoRight'>
			<h3>EDUCATION</h3>
			<p>School Name: {educationInfo.schoolName}</p>
			<p>Degree: {educationInfo.degree}</p>
			<p>Study Date: {educationInfo.studyDate}</p>
			<button className='educationInfoRight-edit'>EDIT</button>
			<button
				className='educationInfoRight-delete'
				onClick={() => {
					setEducationInfo('');
				}}
			>
				DELETE
			</button>
		</div>
	);
}
