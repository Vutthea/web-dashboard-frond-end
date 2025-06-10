import { Link } from 'react-router';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import FilterListIcon from '@mui/icons-material/FilterList';

function CustomerList() {
	const customers = [
		{
			id: 1,
			name: 'Vuth ss',
			service: 'CEO',
			amount: 2,
			price: 300,
			status: 'Completed',
			date: '2025-06-01',
			payment: 'Paid'
		},
		{
			id: 2,
			name: 'Jane Smith',
			service: 'SEO',
			amount: 1,
			price: 150,
			status: 'In Progress',
			date: '2025-06-03',
			payment: 'Pending'
		}
	];
	return (
		<>
			<div className="p-4">
				<h2 className="text-xl font-bold mb-4"> Customer List</h2>
				<div className="flex justify-between">
					<Link to="/Customer">
						<button className="bg-gray-50 text-blue-500 p-3 text-14 font-bold m-2 rounded-2xl">New Create</button>
					</Link>
					<div>
						<FilterListIcon className="size-12 text-green-500 " />
					</div>
				</div>
				<table className="min-w-full border border-gray-300">
					<thead className="bg-gray-100">
						<tr>
							<th className="border px-4 py-2">ID</th>
							<th className="border px-4 py-2">Name</th>
							<th className="border px-4 py-2">Service</th>
							<th className="border px-4 py-2">Amount</th>
							<th className="border px-4 py-2">Price</th>
							<th className="border px-4 py-2">Status</th>
							<th className="border px-4 py-2">Date</th>
							<th className="border px-4 py-2">Payment</th>
							<th className="border px-4 py-2"> Action</th>
						</tr>
					</thead>
					<tbody>
						{customers.map((list) => (
							<tr key={list.id}>
								<td className="border px-4 py-2">{list.id}</td>
								<td className="border px-4 py-2">{list.name}</td>
								<td className="border px-4 py-2">{list.service}</td>
								<td className="border px-4 py-2">{list.amount}</td>
								<td className="border px-4 py-2">{list.price}</td>
								<td className="border px-4 py-2">{list.status}</td>
								<td className="border px-4 py-2">{list.date}</td>
								<td className="border px-4 py-2">{list.payment}</td>
								<td className="border px-4 py-2 flex justify-around">
									<Link to="/Customer">
										<EditIcon className="size-6" />
									</Link>
									<div>
										<DeleteIcon className="size-6 text-red-500" />
									</div>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</>
	);
}

export default CustomerList;
