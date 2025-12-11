export default function EducationInfo() {
	return (
		<div className='educationInfo'>
			<h1>Education Info</h1>
			<form>
				<div className='educationInfo-school'>
					<label htmlFor='name'>SCHOOL NAME:</label>
					<input type='text' id='name' required />
				</div>
				<div className='educationInfo-degree'>
					<label htmlFor='degree'>DEGREE:</label>
					<input type='text' id='degree' required />
				</div>
				<div className='educationInfo-date'>
					<label htmlFor='date'>STUDY DATE:</label>
					<input type="date" id='date' required />
				</div>
				<div className='educationInfo-submit'>
					<button type='submit'>ADD EDUCATION</button>
				</div>
			</form>
		</div>
	);
}
