import { Link } from 'react-router';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

function Permission() {
	const permissions = [
		{
			id: 1,
			name: 'View Users',
			description: 'Allows viewing of user list',
			createDate: '2025-06-01',
			status: 'Active'
		},
		{
			id: 2,
			name: 'Edit Roles',
			description: 'Allows editing of user roles',
			createDate: '2025-06-05',
			status: 'Inactive'
		}
		// Add more rows as needed
	];
	return (
		<>
			<div className="flex justify-between pl-4 pr-4 pt-2">
				<div className="flex">
					<AdminPanelSettingsIcon />
					<p>Permission:List</p>
				</div>
				<Link to="/CreatePermission">
					<button className="bg-orange-500 font-bold p-2 text-white rounded-2xl ">Add New</button>
				</Link>
			</div>

			<div className="p-4">
				<h2 className="text-xl font-semibold mb-4">Permission Table</h2>
				<table className="w-full table-auto border border-gray-300">
					<thead className="bg-gray-100">
						<tr>
							<th className="border px-4 py-2">No</th>
							<th className="border px-4 py-2">Name</th>
							<th className="border px-4 py-2">Description</th>
							<th className="border px-4 py-2">Create Date</th>
							<th className="border px-4 py-2">Status</th>
							<th className="border px-4 py-2">Active</th>
						</tr>
					</thead>
					<tbody>
						{permissions.map((perm, index) => (
							<tr key={perm.id}>
								<td className="border px-4 py-2 text-center">{index + 1}</td>
								<td className="border px-4 py-2">{perm.name}</td>
								<td className="border px-4 py-2">{perm.description}</td>
								<td className="border px-4 py-2 text-center">{perm.createDate}</td>
								<td
									className={`border px-4 py-2 text-center font-semibold ${
										perm.status === 'Active' ? 'text-green-600' : 'text-red-600'
									}`}
								>
									{perm.status}
								</td>
								<td className="border px-4 py-2 flex justify-around">
									<Link
										to="/CreatePermission"
										className="no-underline text-gray-100"
									>
										<div className="text-blue-500">
											<EditIcon />
										</div>
									</Link>
									<div className="text-red-500">
										<DeleteIcon />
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

export default Permission;
