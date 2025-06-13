import { Link } from 'react-router';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { useState } from 'react';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';

function Permission() {
	const allPermissions = [
		// Your full permission list (currently only 4, add more as needed to test pagination)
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
		},
		{
			id: 3,
			name: 'view all record',
			description: 'Allows view of user roles',
			createDate: '2025-08-05',
			status: 'Active'
		},
		{
			id: 4,
			name: 'Can edit all  record',
			description: 'Allows editing of sale roles',
			createDate: '2025-03-14',
			status: 'Active'
		},
		{
			id: 5,
			name: 'View Users',
			description: 'Allows viewing of user list',
			createDate: '2025-06-01',
			status: 'Active'
		},
		{
			id: 6,
			name: 'Edit Roles',
			description: 'Allows editing of user roles',
			createDate: '2025-06-05',
			status: 'Inactive'
		},
		{
			id: 7,
			name: 'view all record',
			description: 'Allows view of user roles',
			createDate: '2025-08-05',
			status: 'Active'
		},
		{
			id: 8,
			name: 'Can edit all  record',
			description: 'Allows editing of sale roles',
			createDate: '2025-03-14',
			status: 'Active'
		},
		{
			id: 9,
			name: 'View Users',
			description: 'Allows viewing of user list',
			createDate: '2025-06-01',
			status: 'Active'
		},
		{
			id: 10,
			name: 'Edit Roles',
			description: 'Allows editing of user roles',
			createDate: '2025-06-05',
			status: 'Inactive'
		},
		{
			id: 11,
			name: 'view all record',
			description: 'Allows view of user roles',
			createDate: '2025-08-05',
			status: 'Active'
		},
		{
			id: 12,
			name: 'Can edit all  record',
			description: 'Allows editing of sale roles',
			createDate: '2025-03-14',
			status: 'Active'
		}

		// Add more records to test pagination (up to at least 10+)
	];

	const [currentPage, setCurrentPage] = useState(1);
	const itemsPerPage = 10;

	const totalItems = allPermissions.length;
	const totalPages = Math.ceil(totalItems / itemsPerPage);

	const startIndex = (currentPage - 1) * itemsPerPage;
	const currentPermissions = allPermissions.slice(startIndex, startIndex + itemsPerPage);

	const handleNext = () => {
		if (currentPage < totalPages) setCurrentPage(currentPage + 1);
	};

	const handlePrev = () => {
		if (currentPage > 1) setCurrentPage(currentPage - 1);
	};

	return (
		<>
			<div className="flex justify-between pl-4 pr-4 pt-6">
				<div className="flex">
					<AdminPanelSettingsIcon className="text-green-950" />
					<p className="text-2xl font-semibold text-green-950 ">Permission:List</p>
				</div>
				<Link to="/CreatePermission">
					<button className="bg-orange-500 font-bold p-3 text-white rounded-2xl">Add New</button>
				</Link>
			</div>

			<div className="p-4">
				<h2 className="text-xl font-semibold mb-2">Ninja Dashboard by permission</h2>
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
						{currentPermissions.map((perm, index) => (
							<tr
								key={perm.id}
								className="border"
							>
								<td className="border px-4 py-2 text-center">{startIndex + index + 1}</td>
								<td className="px-4 py-2">{perm.name}</td>
								<td className="px-4 py-2">{perm.description}</td>
								<td className="px-4 py-2 text-center">{perm.createDate}</td>
								<td
									className={`px-4 py-2 text-center font-semibold ${
										perm.status === 'Active' ? 'text-green-600' : 'text-red-600'
									}`}
								>
									{perm.status}
								</td>
								<td className="border px-4 py-2 flex justify-around">
									<Link
										to="/CreatePermission"
										className="text-blue-500"
									>
										<EditIcon />
									</Link>
									<div className="text-red-500">
										<DeleteIcon />
									</div>
								</td>
							</tr>
						))}
					</tbody>
				</table>

				{/* Pagination Footer */}
				<div className="flex items-center justify-end pt-4 ">
					<p className="text-xl text-gray-600 ">
						{startIndex + 1}–{Math.min(startIndex + itemsPerPage, totalItems)} of {totalItems}
					</p>
					<div className="flex space-x-2">
						<button
							onClick={handlePrev}
							disabled={currentPage === 1}
							className={`px-3 py-1 rounded ${currentPage === 1 ? 'text-gray-400' : 'text-black'}`}
						>
							<KeyboardArrowLeftIcon className="size-8" />
						</button>
						<button
							onClick={handleNext}
							disabled={currentPage === totalPages}
							className={`px-3 py-1 rounded ${currentPage === totalPages ? 'text-gray-400' : 'text-black'}`}
						>
							<KeyboardArrowRightIcon className="size-8" />
						</button>
					</div>
				</div>
			</div>
		</>
	);
}

export default Permission;
