import { Link } from 'react-router';
import { useState } from 'react';

function CreateSale() {
	const [formData, setFormData] = useState({
		id: '',
		saleName: '',
		position: '',
		email: '',
		phoneNumber: ''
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
		console.log('Sale Data:', formData);
		alert('Sale Created!\n\n' + JSON.stringify(formData, null, 2));
		setFormData({
			id: '',
			saleName: '',
			position: '',
			email: '',
			phoneNumber: ''
		});
	};

	return (
		<>
			<div className="w-full p-3">
				<div className="text-2xl font-bold text-black">Welcom to Sale Manager come to ninja dashboad</div>
				<p>All sale manager shoute be input record all sale person in team </p>
			</div>
			<div className="max-w-xl mx-auto p-6 bg-white shadow-md rounded-xl mt-10">
				<h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Create Sale</h2>
				<form
					onSubmit={handleSubmit}
					className="space-y-4"
				>
					<div>
						<label className="block text-sm font-medium text-gray-700">ID</label>
						<input
							type="text"
							name="id"
							value={formData.id}
							onChange={handleChange}
							required
							className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
						/>
					</div>

					<div>
						<label className="block text-sm font-medium text-gray-700">Sale Name</label>
						<input
							type="text"
							name="saleName"
							value={formData.saleName}
							onChange={handleChange}
							required
							className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
						/>
					</div>

					<div>
						<label className="block text-sm font-medium text-gray-700">Position</label>
						<input
							type="text"
							name="position"
							value={formData.position}
							onChange={handleChange}
							required
							className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
						/>
					</div>

					<div>
						<label className="block text-sm font-medium text-gray-700">Email</label>
						<input
							type="email"
							name="email"
							value={formData.email}
							onChange={handleChange}
							required
							className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
						/>
					</div>

					<div>
						<label className="block text-sm font-medium text-gray-700">Phone Number</label>
						<input
							type="tel"
							name="phoneNumber"
							value={formData.phoneNumber}
							onChange={handleChange}
							required
							className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
						/>
					</div>

					<Link to="/SaleManagerList">
						<button
							type="submit"
							className="w-full bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 transition duration-200"
						>
							Create Sale
						</button>
					</Link>
				</form>
			</div>
		</>
	);
}

export default CreateSale;
