import { Link } from 'react-router';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteIcon from '@mui/icons-material/Delete';

function SaleManagerList() {
	const salesData = [
		{
			id: 1,
			saleName: 'John Doe',
			position: 'Sales Manager',
			email: 'john.doe@example.com',
			phoneNumber: '123-456-7890'
		},
		{
			id: 2,
			saleName: 'Jane Smith',
			position: 'Sales Executive',
			email: 'jane.smith@example.com',
			phoneNumber: '234-567-8901'
		},
		{
			id: 3,
			saleName: 'Michael Lee',
			position: 'Account Manager',
			email: 'michael.lee@example.com',
			phoneNumber: '345-678-9012'
		}
	];

	return (
		<div className="p-4">
			<h2 className="text-xl font-bold mb-4">Sales List</h2>
			<div>
				<Link to="/CreateSale">
					<button className="bg-gray-50 border border-green-700 p-1 m-2 text-xl font-bold text-blue-500">
						Add New
					</button>
				</Link>
			</div>
			<table className="w-full border-collapse border border-gray-300">
				<thead className="bg-gray-100">
					<tr>
						<th className="border border-gray-300 px-4 py-2">ID</th>
						<th className="border border-gray-300 px-4 py-2">Sale Name</th>
						<th className="border border-gray-300 px-4 py-2">Position</th>
						<th className="border border-gray-300 px-4 py-2">Email</th>
						<th className="border border-gray-300 px-4 py-2">Phone Number</th>
						<th className="border border-gray-300 px-4 py-2">Action</th>
					</tr>
				</thead>
				<tbody>
					{salesData.map((sale) => (
						<tr key={sale.id}>
							<td className="border border-gray-300 px-4 py-2">{sale.id}</td>
							<td className="border border-gray-300 px-4 py-2">{sale.saleName}</td>
							<td className="border border-gray-300 px-4 py-2">{sale.position}</td>
							<td className="border border-gray-300 px-4 py-2">{sale.email}</td>
							<td className="border border-gray-300 px-4 py-2">{sale.phoneNumber}</td>
							<td className="border border-gray-300 px-4 py-2 flex justify-around">
								<div className="text-green-500">
									<EditOutlinedIcon />
								</div>
								<div className="text-red-500">
									<DeleteIcon />
								</div>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}

export default SaleManagerList;
