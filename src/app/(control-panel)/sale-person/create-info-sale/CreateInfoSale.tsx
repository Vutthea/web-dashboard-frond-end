import { useState } from 'react';
import { Link } from 'react-router';

function CreateInfoSale() {
	const [formData, setFormData] = useState({
		id: '',
		boostName: '',
		customerName: '',
		service: '',
		date: '',
		payment: '',
		remark: ''
	});

	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData((prev) => ({ ...prev, [name]: value }));
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		console.log('Form submitted:', formData);
		// You can send `formData` to your API here
	};
	return (
		<>
			<div className="m-4">
				<p> Welcom come to dashboard record</p>
			</div>
			<form
				onSubmit={handleSubmit}
				className="w-full  mt-4 max-w-xl mx-auto p-4 border rounded-lg shadow space-y-4"
			>
				<h2 className="text-xl font-semibold">Sale Person Form</h2>

				<div>
					<label className="block mb-1 font-medium">ID</label>
					<input
						type="text"
						name="id"
						value={formData.id}
						onChange={handleChange}
						className="w-full border p-2 rounded"
						required
					/>
				</div>

				<div>
					<label className="block mb-1 font-medium">Boost Name</label>
					<input
						type="text"
						name="boostName"
						value={formData.boostName}
						onChange={handleChange}
						className="w-full border p-2 rounded"
					/>
				</div>

				<div>
					<label className="block mb-1 font-medium">Customer Name</label>
					<input
						type="text"
						name="customerName"
						value={formData.customerName}
						onChange={handleChange}
						className="w-full border p-2 rounded"
					/>
				</div>

				<div>
					<label className="block mb-1 font-medium">Service</label>
					<input
						type="text"
						name="service"
						value={formData.service}
						onChange={handleChange}
						className="w-full border p-2 rounded"
					/>
				</div>

				<div>
					<label className="block mb-1 font-medium">Date</label>
					<input
						type="date"
						name="date"
						value={formData.date}
						onChange={handleChange}
						className="w-full border p-2 rounded"
					/>
				</div>

				<div>
					<label className="block mb-1 font-medium">Payment</label>
					<input
						type="text"
						name="payment"
						value={formData.payment}
						onChange={handleChange}
						className="w-full border p-2 rounded"
					/>
				</div>

				<div>
					<label className="block mb-1 font-medium">Remark</label>
					<textarea
						name="remark"
						value={formData.remark}
						onChange={handleChange}
						className="w-full border p-2 rounded"
					/>
				</div>

				<Link to="/ListSalePerson">
					<button
						type="submit"
						className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
					>
						Submit
					</button>
				</Link>
			</form>
		</>
	);
}

export default CreateInfoSale;
