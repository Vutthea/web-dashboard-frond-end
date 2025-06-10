import { Link } from 'react-router';

function ListInfoBoost() {
	const data = [
		{
			id: 1,
			nameCustomer: 'John Doe',
			date: '2025-06-09',
			amount: '$250.00',
			paymentMethod: 'Credit Card',
			remark: 'Paid in full'
		},
		{
			id: 2,
			nameCustomer: 'Jane Smith',
			date: '2025-06-08',
			amount: '$180.00',
			paymentMethod: 'Cash',
			remark: 'Partial payment'
		},
		{
			id: 3,
			nameCustomer: 'Bob Johnson',
			date: '2025-06-07',
			amount: '$300.00',
			paymentMethod: 'PayPal',
			remark: 'Pending'
		}
	];
	return (
		<>
			<div>
				<div className="p-2 m-2 ">This Info Recode that input by boostPerson </div>
				<Link to="/BoostPerson">
					<button className=" p-2 text-blue-500 bg-gray-50 border border-black mt-2 m-4">Add New Record</button>
				</Link>
			</div>
			<div className="p-4">
				<h2 className="text-xl font-semibold mb-4">ListinfoBoots</h2>
				<div className="overflow-x-auto">
					<table className="min-w-full border border-gray-300">
						<thead className="bg-gray-100">
							<tr>
								<th className="border px-4 py-2">ID</th>
								<th className="border px-4 py-2">Customer Name</th>
								<th className="border px-4 py-2">Date</th>
								<th className="border px-4 py-2">Amount</th>
								<th className="border px-4 py-2">Payment Method</th>
								<th className="border px-4 py-2">Remark</th>
							</tr>
						</thead>
						<tbody>
							{data.map((row) => (
								<tr
									key={row.id}
									className="text-center"
								>
									<td className="border px-4 py-2">{row.id}</td>
									<td className="border px-4 py-2">{row.nameCustomer}</td>
									<td className="border px-4 py-2">{row.date}</td>
									<td className="border px-4 py-2">{row.amount}</td>
									<td className="border px-4 py-2">{row.paymentMethod}</td>
									<td className="border px-4 py-2">{row.remark}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</div>
		</>
	);
}

export default ListInfoBoost;
