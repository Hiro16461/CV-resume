export default function PersonalInfo({ personalInfo, setPersonalInfo }) {

	const handleSubmit = e => {
		e.preventDefault();
	}
	return (
		<div className='personalInfo'>
			<h1>Personal Info</h1>
			<form onSubmit={handleSubmit}>
				<div className='personalInfo-name'>
					<label htmlFor='name'>NAME:</label>
					<input
						type='text'
						id='name'
						name='name'
						required
						onChange={(e) => {
							setPersonalInfo({ ...personalInfo, name: e.target.value });
						}}
					/>
				</div>
				<div className='personalInfo-email'>
					<label htmlFor='email'>E-MAIL:</label>
					<input
						type='email'
						id='email'
						name='email'
						required
						onChange={(e) => {
							setPersonalInfo({ ...personalInfo, email: e.target.value });
						}}
					/>
				</div>
				<div className='personalInfo-phone'>
					<label htmlFor='phone'>PHONE NUMBER:</label>
					<input
						type='tel'
						id='phone'
						name='phone'
						required
						onChange={(e) => {
							setPersonalInfo({ ...personalInfo, phoneNumber: e.target.value });
						}}
					/>
				</div>
				<div className='personalInfo-submit'>
					<button type='submit'>SUBMIT</button>
				</div>
			</form>
		</div>
	);
}
