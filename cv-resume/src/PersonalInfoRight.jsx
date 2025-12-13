export default function PersonalInfoRight({ personalInfo, setPersonalInfo }) {

	return (
		<div className='personalInfoRight'>
			<p>Curriculum Page</p>
			<h3>PERSONAL INFO</h3>
			<p>Name: {personalInfo.name}</p>
			<p>Email: {personalInfo.email}</p>
			<p>Phone: {personalInfo.phoneNumber}</p>
			<button className='personalInfoRight-edit'>EDIT</button>
		</div>
	);
}
