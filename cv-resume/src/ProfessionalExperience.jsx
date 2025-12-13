export default function ProfessionalExperience({
	professionalInfo,
	setProfessionalInfo,
}) {
	return (
		<div className='professionalExperience'>
			<h1>Professional Experience</h1>
			<form>
				<div className='professionalExperience-title'>
					<label htmlFor='title'>JOB TITLE:</label>
					<input
						type='text'
						id='title'
						required
						onChange={(e) => {
							setProfessionalInfo({
								...professionalInfo,
								jobTitle: e.target.value,
							});
						}}
					/>
				</div>
				<div className='professionalExperience-company'>
					<label htmlFor='company'>COMPANY NAME:</label>
					<input
						type='text'
						id='company'
						required
						onChange={(e) => {
							setProfessionalInfo({
								...professionalInfo,
								companyName: e.target.value,
							});
						}}
					/>
				</div>
				<div className='professionalExperience-description'>
					<label htmlFor='description'>JOB DESCRIPTION:</label>
					<textarea
						name='description'
						id='description'
						onChange={(e) => {
							setProfessionalInfo({
								...professionalInfo,
								jobDescription: e.target.value,
							});
						}}
					></textarea>
				</div>
				<div className='professionalExperience-startDate'>
					<label htmlFor='start-date'>START DATE:</label>
					<input
						type='date'
						required
						name='start-date'
						onChange={(e) => {
							setProfessionalInfo({
								...professionalInfo,
								startDate: e.target.value,
							});
						}}
					/>
				</div>
				<div className='professionalExperience-endDate'>
					<label htmlFor='end-date'>END DATE:</label>
					<input
						type='date'
						required
						name='end-date'
						onChange={(e) => {
							setProfessionalInfo({
								...professionalInfo,
								endDate: e.target.value,
							});
						}}
					/>
				</div>
				<div className='professionalExperience-submit'>
					<button type='submit'>ADD PROFESSIONAL EXPERIENCE</button>
				</div>
			</form>
		</div>
	);
}
