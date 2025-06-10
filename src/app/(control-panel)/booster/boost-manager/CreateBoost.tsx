import { useState } from 'react';
import { Link } from 'react-router';

function CreateBoost() {
	const [formData, setFormData] = useState({
		id: '',
		name: '',
		position: '',
		gmail: ''
	});

	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData((prev) => ({
			...prev,
			[name]: value
		}));
	};

	const handleSubmit = (e) => {
		e.preventDefault();

		// Basic validation
		if (!formData.id || !formData.name || !formData.position || !formData.gmail) {
			alert('Please fill in all fields.');
			return;
		}

		if (!formData.gmail.includes('@gmail.com')) {
			alert('Gmail must be a valid gmail address.');
			return;
		}

		// Submit logic here — e.g., send to backend
		console.log('Submitted Manager:', formData);

		// Reset form
		setFormData({ id: '', name: '', position: '', gmail: '' });
	};

	return (
		<>
			<div className="m-4 w-full ">
				<div>
					<p>Welcome to input info Boost person in your Team!</p>
				</div>
				<Link
					to="/BoostList"
					className="no-underline"
				>
					<button className="bg-gray-50 text-orange-500 p-2 border border-black mt-2">List:BoostPerson</button>
				</Link>
			</div>
			<div className="p-4 max-w-md mx-auto bg-white shadow-md rounded mt-2">
				<h2 className="text-xl font-bold mb-4">Add Boost Manager</h2>
				<form
					onSubmit={handleSubmit}
					className="space-y-3"
				>
					<input
						type="text"
						name="id"
						value={formData.id}
						onChange={handleChange}
						placeholder="ID"
						className="w-full border p-2 rounded"
					/>
					<input
						type="text"
						name="name"
						value={formData.name}
						onChange={handleChange}
						placeholder="Name"
						className="w-full border p-2 rounded"
					/>
					<input
						type="text"
						name="position"
						value={formData.position}
						onChange={handleChange}
						placeholder="Position"
						className="w-full border p-2 rounded"
					/>
					<input
						type="email"
						name="gmail"
						value={formData.gmail}
						onChange={handleChange}
						placeholder="Gmail"
						className="w-full border p-2 rounded"
					/>
					<Link to="/BoostList">
						<button
							type="submit"
							className="w-full bg-blue-500 text-white p-2 rounded"
						>
							Submit
						</button>
					</Link>
				</form>
			</div>
		</>
	);
}

export default CreateBoost;
