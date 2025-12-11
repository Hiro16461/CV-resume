export default function ProfessionalExperience() {
    return (
			<div className='professionalExperience'>
				<h1>Professional Experience</h1>
				<form>
					<div className='professionalExperience-title'>
						<label htmlFor='title'>JOB TITLE:</label>
						<input type='text' id='title' required />
					</div>
					<div className='professionalExperience-company'>
						<label htmlFor='company'>COMPANY NAME:</label>
						<input type='text' id='company' required />
					</div>
					<div className='professionalExperience-description'>
						<label htmlFor='description'>JOB DESCRIPTION:</label>
						<textarea name="description" id="description"></textarea>
					</div>
					<div className='professionalExperience-startDate'>
						<label htmlFor='start-date'>START DATE:</label>
						<input type="date" required name="start-date"/>
					</div>
					<div className='professionalExperience-endDate'>
						<label htmlFor='end-date'>END DATE:</label>
						<input type="date" required name="end-date"/>
					</div>
					<div className='professionalExperience-submit'>
						<button type='submit'>ADD PROFESSIONAL EXPERIENCE</button>
					</div>
				</form>
			</div>
		);
}