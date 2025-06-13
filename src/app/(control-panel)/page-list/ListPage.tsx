import { useState } from 'react';
import { Link } from 'react-router';
import EditIcon from '@mui/icons-material/Edit';
import ContactPageIcon from '@mui/icons-material/ContactPage';
import DeleteIcon from '@mui/icons-material/Delete';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';

function ListPage() {
	// ✅ Your actual page data
	const allPages = [
		{ id: '1', name: 'Dashboard', url: 'dashboard', status: 'active' },
		{ id: '2', name: 'Login', url: 'login', status: 'active' },
		{ id: '3', name: 'Accountant', url: 'accountant', status: 'active' },
		{ id: '4', name: 'Sale Manager', url: 'sales', status: 'active' },
		{ id: '5', name: 'Sale Person', url: 'sale-manage', status: 'active' },
		{ id: '6', name: 'Boost Manager', url: 'boost-manager', status: 'active' },
		{ id: '7', name: 'Boost Person', url: 'boost-person', status: 'active' },
		{ id: '8', name: 'Reports', url: 'reports', status: 'inactive' },
		{ id: '9', name: 'Profile', url: 'profile', status: 'active' },
		{ id: '10', name: 'Settings', url: 'settings', status: 'inactive' },
		{ id: '11', name: 'Notifications', url: 'notifications', status: 'active' },
		{ id: '12', name: 'Analytics', url: 'analytics', status: 'active' },
		{ id: '13', name: 'Billing', url: 'billing', status: 'inactive' }
	];

	const rowsPerPage = 10;
	const [currentPage, setCurrentPage] = useState(1);
	const totalItems = allPages.length;
	const totalPages = Math.ceil(totalItems / rowsPerPage);

	const startIndex = (currentPage - 1) * rowsPerPage;
	const endIndex = Math.min(startIndex + rowsPerPage, totalItems);
	const currentRows = allPages.slice(startIndex, endIndex);

	const handlePrev = () => {
		if (currentPage > 1) setCurrentPage(currentPage - 1);
	};

	const handleNext = () => {
		if (currentPage < totalPages) setCurrentPage(currentPage + 1);
	};

	return (
		<div className="p-6">
			{/* Header */}
			<div className="flex justify-between items-center mb-4">
				<div className="flex items-center">
					<ContactPageIcon />
					<h1 className="text-xl font-bold text-black ml-2">Page: List</h1>
				</div>
				<Link to="/CreatePage">
					<button className="bg-orange-500 text-white px-4 py-2 rounded-xl">Add New</button>
				</Link>
			</div>

			{/* Table */}
			<div className="overflow-x-auto">
				<table className="min-w-full border border-gray-300">
					<thead className="bg-gray-100">
						<tr>
							<th className="py-2 px-4 border">No</th>
							<th className="py-2 px-4 border">Name</th>
							<th className="py-2 px-4 border">URL</th>
							<th className="py-2 px-4 border">Status</th>
							<th className="py-2 px-4 border">Action</th>
						</tr>
					</thead>
					<tbody>
						{currentRows.map((page, index) => (
							<tr
								key={page.id}
								className="text-center"
							>
								<td className="py-2 px-4 border">{startIndex + index + 1}</td>
								<td className="py-2 px-4 border">{page.name}</td>
								<td className="py-2 px-4 border text-blue-600">{page.url}</td>
								<td className={`py-2 px-4 border ${page.status === 'active' ? 'text-green-600' : 'text-red-600'}`}>
									{page.status}
								</td>
								<td className="py-2 px-4 border flex justify-center space-x-3">
									<Link
										to="/CreatePage"
										className="text-blue-500"
									>
										<EditIcon />
									</Link>
									<button className="text-red-500">
										<DeleteIcon />
									</button>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>

			{/* Pagination */}
			<div className="flex justify-end items-center mt-4 text-sm text-gray-700 space-x-4">
				<span className=" text-xl ">
					{startIndex + 1}–{endIndex} of {totalItems}
				</span>
				<button
					onClick={handlePrev}
					disabled={currentPage === 1}
					className={`px-2 ${currentPage === 1 ? 'text-gray-400' : ''}`}
				>
					<KeyboardArrowLeftIcon className="size-8" />
				</button>
				<button
					onClick={handleNext}
					disabled={currentPage === totalPages}
					className={`px-2 ${currentPage === totalPages ? 'text-gray-400' : ''}`}
				>
					<KeyboardArrowRightIcon className="size-8" />
				</button>
			</div>
		</div>
	);
}

export default ListPage;
