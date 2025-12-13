export default function EducationInfo({educationInfo, setEducationInfo}) {
	return (
		<div className='educationInfo'>
			<h1>Education Info</h1>
			<form onSubmit={e => e.preventDefault()}>
				<div className='educationInfo-school'>
					<label htmlFor='name'>SCHOOL NAME:</label>
					<input
						type='text'
						id='name'
						required
						onChange={(e) => {
							setEducationInfo({
								...educationInfo,
								schoolName: e.target.value,
							});
						}}
					/>
				</div>
				<div className='educationInfo-degree'>
					<label htmlFor='degree'>DEGREE:</label>
					<input
						type='text'
						id='degree'
						required
						onChange={(e) => {
							setEducationInfo({
								...educationInfo,
								degree: e.target.value,
							});
						}}
					/>
				</div>
				<div className='educationInfo-date'>
					<label htmlFor='date'>STUDY DATE:</label>
					<input
						type='date'
						id='date'
						required
						onChange={(e) => {
							setEducationInfo({
								...educationInfo,
								studyDate: e.target.value,
							});
						}}
					/>
				</div>
				<div className='educationInfo-submit'>
					<button type='submit'>ADD EDUCATION</button>
				</div>
			</form>
		</div>
	);
}
