export default function PersonalInfo() {
	return (
		<div className='personalInfo'>
			<h1>Personal Info</h1>
			<form>
				<div className='personalInfo-name'>
					<label htmlFor='name'>NAME:</label>
					<input type='text' id='name' required />
				</div>
				<div className='personalInfo-email'>
					<label htmlFor='email'>E-MAIL:</label>
					<input type='email' id='email' required />
				</div>
				<div className='personalInfo-phone'>
					<label htmlFor='phone'>PHONE NUMBER:</label>
					<input type='tel' id='phone' required />
				</div>
				<div className='personalInfo-submit'>
					<button type='submit'>SUBMIT</button>
				</div>
			</form>
		</div>
	);
}
