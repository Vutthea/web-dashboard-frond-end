import { Link } from 'react-router';
import { useState } from 'react';

function BoostPerson() {
	const initialState = {
		id: '',
		nameCustomer: '',
		data: '',
		amount: '',
		payment: '',
		remark: ''
	};

	const [formData, setFormData] = useState(initialState);

	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData((prev) => ({
			...prev,
			[name]: value
		}));
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		console.log('Submitted Data:', formData);
		// You can send formData to backend here

		// Clear the form
		setFormData(initialState);
	};

	return (
		<form
			onSubmit={handleSubmit}
			className="w-full mt-2 p-4 max-w-md mx-auto bg-white shadow-md rounded-md space-y-4"
		>
			<h2 className="text-xl font-bold mb-4">Boostperson Form</h2>

			<input
				type="text"
				name="id"
				placeholder="ID"
				value={formData.id}
				onChange={handleChange}
				className="w-full border px-3 py-2 rounded"
				required
			/>

			<input
				type="text"
				name="nameCustomer"
				placeholder="Customer Name"
				value={formData.nameCustomer}
				onChange={handleChange}
				className="w-full border px-3 py-2 rounded"
				required
			/>

			<input
				type="date"
				name="data"
				value={formData.data}
				onChange={handleChange}
				className="w-full border px-3 py-2 rounded"
				required
			/>

			<input
				type="number"
				name="amount"
				placeholder="Amount"
				value={formData.amount}
				onChange={handleChange}
				className="w-full border px-3 py-2 rounded"
				required
			/>

			<input
				type="text"
				name="payment"
				placeholder="Payment Method"
				value={formData.payment}
				onChange={handleChange}
				className="w-full border px-3 py-2 rounded"
			/>

			<textarea
				name="remark"
				placeholder="Remark"
				value={formData.remark}
				onChange={handleChange}
				className="w-full border px-3 py-2 rounded"
				rows={3}
			/>

			<Link to="/ListInfoBoost">
				<button
					type="submit"
					className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
				>
					Submit
				</button>
			</Link>
		</form>
	);
}

export default BoostPerson;
