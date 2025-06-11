import { useState } from 'react';
import { Link } from 'react-router';
import EditIcon from '@mui/icons-material/Edit';
import ContactPageIcon from '@mui/icons-material/ContactPage';
import DeleteIcon from '@mui/icons-material/Delete';

function ListPage() {
	const [listPages, setListPages] = useState([
		{ id: '1', name: 'Dashboard', url: 'dashboard', status: 'active' },
		{ id: '2', name: 'Logn', url: 'Logn', status: 'active' },
		{ id: '3', name: 'Accountant', url: 'Accountant', status: 'active' },
		{ id: '4', name: 'Sale Manager', url: 'sales', status: 'active' },
		{ id: '5', name: 'Sale pesron', url: 'Sale Manage', status: 'active' },
		{ id: '6', name: 'Boost manager', url: 'Boost manager', status: 'inactive' },
		{ id: '7', name: 'Boost person', url: 'Boost person', status: 'active' },
		{ id: '8', name: 'Reports', url: 'reports', status: 'inactive' }
	]);
	return (
		<>
			<div className="p-6 flex justify-between ">
				<div className=" flex tesx-green p-2">
					<ContactPageIcon />
					<p className="text-black font-bold text-xl pl-2">Page:List</p>
				</div>

				<Link to="/CreatePage">
					<button className="p-2 m-2 bg-black text-white items-end rounded-2xl ">Add New</button>
				</Link>
			</div>
			<div className="overflow-x-auto p-4">
				<table className="min-w-full border border-gray-500 ">
					<thead className="bg-gray-100">
						<tr>
							<th className="py-2 px-4 border">ID</th>
							<th className="py-2 px-4 border">Name</th>
							<th className="py-2 px-4 border">URL</th>
							<th className="py-2 px-4 border">Status</th>
							<th className="py-2 px-4 border">Action</th>
						</tr>
					</thead>
					<tbody>
						{listPages.map((page) => (
							<tr
								key={page.id}
								className="text-center border"
							>
								<td className="py-2 px-4 border">{page.id}</td>
								<td className="py-2 px-4 ">{page.name}</td>
								<td className="py-2 px-4  text-blue-600">{page.url}</td>
								<td className={`py-2 px-4  ${page.status === 'active' ? 'text-green-600' : 'text-red-600'}`}>
									{page.status}
								</td>
								<td className="py-2 px-4 border flex justify-around ">
									<Link to="/CreatePage">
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
						{listPages.length === 0 && (
							<tr>
								<td
									//colSpan="4"
									className="py-4 text-center text-gray-500"
								>
									No pages available
								</td>
							</tr>
						)}
					</tbody>
				</table>
			</div>
		</>
	);
}

export default ListPage;
