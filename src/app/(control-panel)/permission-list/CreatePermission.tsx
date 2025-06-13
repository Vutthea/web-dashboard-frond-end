import { useState } from 'react';
import { Link } from 'react-router';

function CreatePermission() {
	const [formData, setFormData] = useState({
		name: '',
		status: 'active',
		description: ''
	});

	const handleChange = (e) => {
		const { name, value } = e.target; // fixed typo here: e.targe → e.target
		setFormData((prev) => ({
			...prev,
			[name]: value
		}));
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		// console.log('Submitted permission:', formData);
	};

	return (
		<>
			<div className="p-4  ">
				<p className="text-2xl font-bold">This is for Create Permission</p>
			</div>
			<form
				onSubmit={handleSubmit}
				className="w-full mt-2  mx-auto p-6 bg-white rounded-md shadow-md"
			>
				<div className="mb-4">
					<label
						className="block text-gray-700 font-semibold mb-1"
						htmlFor="name"
					>
						Name:
					</label>
					<input
						id="name"
						type="text"
						name="name"
						value={formData.name}
						onChange={handleChange}
						required
						className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
					/>
				</div>

				<div className="mb-4">
					<label
						className="block text-gray-700 font-semibold mb-1"
						htmlFor="status"
					>
						Status:
					</label>
					<select
						id="status"
						name="status"
						value={formData.status}
						onChange={handleChange}
						required
						className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
					>
						<option value="active">Active</option>
						<option value="inactive">Inactive</option>
					</select>
				</div>

				<div className="mb-6">
					<label
						className="block text-gray-700 font-semibold mb-1"
						htmlFor="description"
					>
						Description:
					</label>
					<textarea
						id="description"
						name="description"
						value={formData.description}
						onChange={handleChange}
						rows={4}
						className="w-full px-3 py-2 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
					/>
				</div>

				<Link to="/permission">
					<button
						type="submit"
						className="w-full bg-blue-600 text-white font-semibold py-2 rounded-md hover:bg-blue-700 transition"
					>
						Create Permission
					</button>
				</Link>
				<Link to="/permission">
					<button
						type="submit"
						className=" mt-2 w-full bg-gray-300 text-red-500 font-semibold py-2 rounded-md hover:bg-gray-300 transition"
					>
						Cancel
					</button>
				</Link>
			</form>
		</>
	);
}

export default CreatePermission;
