import { useState } from 'react';
import { Link } from 'react-router';

function CreatePage() {
	const [formData, setFormData] = useState({
		id: '',
		name: '',
		url: '',
		status: ''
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
		// console.log('Form submitted:', formData);
		setFormData({ id: '', name: '', url: '', status: '' });
	};

	return (
		<div className="w-full">
			<div className="text-2xl p-2 m-4">Ninja Web-Dashboard </div>
			<div className=" w-full p-4  mx-auto bg-white rounded-xl shadow-md space-y-4">
				<h2 className="text-xl font-bold">Create Page</h2>
				<form
					onSubmit={handleSubmit}
					className="p-4 space-y-4"
				>
					<div>
						<label className="block text-sm font-medium">ID</label>
						<input
							type="text"
							name="id"
							value={formData.id}
							onChange={handleChange}
							className="mt-1 block w-full border border-gray-300 rounded-md p-2"
							required
						/>
					</div>

					<div>
						<label className="block text-sm font-medium">Name</label>
						<input
							type="text"
							name="name"
							value={formData.name}
							onChange={handleChange}
							className="mt-1 block w-full border border-gray-300 rounded-md p-2"
							required
						/>
					</div>

					<div>
						<label className="block text-sm font-medium">URL</label>
						<input
							type="text"
							name="url"
							value={formData.url}
							onChange={handleChange}
							className="mt-1 block w-full border border-gray-300 rounded-md p-2"
							required
						/>
					</div>

					<div>
						<label className="block text-sm font-medium">Status</label>
						<select
							name="status"
							value={formData.status}
							onChange={handleChange}
							className="mt-1 block w-full border border-gray-300 rounded-md p-2"
							required
						>
							<option value="">Select Status</option>
							<option value="active">Active</option>
							<option value="inactive">Inactive</option>
						</select>
					</div>

					<Link to="/ListPage">
						<button
							type="submit"
							className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
						>
							Submit
						</button>
					</Link>
					<button
						type="submit"
						className="w-full border-gray-300  text-red-500 py-2 mt-4 rounded-md hover: bg-gray-300 "
					>
						cancel
					</button>
				</form>
			</div>
		</div>
	);
}

export default CreatePage;
