import { Link } from 'react-router';

function ListSalePeson() {
	const salesData = [
		{
			id: 1,
			boostName: 'Boost A',
			customerName: 'John Doe',
			service: 'Consulting',
			date: '2025-06-09',
			payment: '$200',
			remark: 'Paid in full'
		},
		{
			id: 2,
			boostName: 'Boost B',
			customerName: 'Jane Smith',
			service: 'Repair',
			date: '2025-06-08',
			payment: '$150',
			remark: 'Pending payment'
		},
		{
			id: 3,
			boostName: 'Boost C',
			customerName: 'Mark Lee',
			service: 'Installation',
			date: '2025-06-07',
			payment: '$300',
			remark: 'Completed'
		}
	];

	return (
		<>
			<div className="m-4 ">
				<div>This this Info record Sale person to Customer</div>
				<Link to="/CreateInfoSale">
					<button className="bg-gray-50 text-blue-500 p-2 mt-2 border border-black">Add new</button>
				</Link>
			</div>
			<div className="p-4">
				<h2 className="text-xl font-bold mb-4">List of Sale Persons</h2>
				<div className="overflow-x-auto">
					<table className="min-w-full border border-gray-300">
						<thead className="bg-gray-100">
							<tr>
								<th className="border px-4 py-2">ID</th>
								<th className="border px-4 py-2">Boost Name</th>
								<th className="border px-4 py-2">Customer Name</th>
								<th className="border px-4 py-2">Service</th>
								<th className="border px-4 py-2">Date</th>
								<th className="border px-4 py-2">Payment</th>
								<th className="border px-4 py-2">Remark</th>
							</tr>
						</thead>
						<tbody>
							{salesData.map((sale) => (
								<tr
									key={sale.id}
									className="text-center"
								>
									<td className="border px-4 py-2">{sale.id}</td>
									<td className="border px-4 py-2">{sale.boostName}</td>
									<td className="border px-4 py-2">{sale.customerName}</td>
									<td className="border px-4 py-2">{sale.service}</td>
									<td className="border px-4 py-2">{sale.date}</td>
									<td className="border px-4 py-2">{sale.payment}</td>
									<td className="border px-4 py-2">{sale.remark}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</div>
		</>
	);
}

export default ListSalePeson;
