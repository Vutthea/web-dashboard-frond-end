import { Link } from 'react-router';
import EditIcon from '@mui/icons-material/Edit';

function BoostList() {
	const sampleBoostManagers = [
		{ id: '1', name: 'Alice Johnson', position: 'Team Lead', gmail: 'alice@gmail.com' },
		{ id: '2', name: 'Bob Smith', position: 'Developer', gmail: 'bob@gmail.com' },
		{ id: '3', name: 'Clara White', position: 'Designer', gmail: 'clara@gmail.com' }
	];
	return (
		<>
			<div className="m-4 text-2xl">
				<div>This the List for boost manager assign boost person</div>
				<Link
					to="/CreateBoost"
					className="no-underline text-blue-500"
				>
					<button className="p-2 border border-black bg-gray-50 mt-2">Add New</button>
				</Link>
			</div>
			<div className="w-full min-h-screen bg-gray-50 p-6">
				<div className="w-full max-w-7xl mx-auto bg-white shadow-md rounded p-6">
					<h2 className="text-3xl font-bold mb-6">Boost Manager List</h2>
					<div className="overflow-x-auto">
						<table className="w-full table-auto border-collapse">
							<thead>
								<tr className="bg-gray-100 text-left">
									<th className="border px-4 py-3">ID</th>
									<th className="border px-4 py-3">Name</th>
									<th className="border px-4 py-3">Position</th>
									<th className="border px-4 py-3">Gmail</th>
									<th className="border px-4 py-3 text-center">Action</th>
								</tr>
							</thead>
							<tbody>
								{sampleBoostManagers.map((manager) => (
									<tr
										key={manager.id}
										className="hover:bg-gray-50"
									>
										<td className="border px-4 py-2">{manager.id}</td>
										<td className="border px-4 py-2">{manager.name}</td>
										<td className="border px-4 py-2">{manager.position}</td>
										<td className="border px-4 py-2">{manager.gmail}</td>
										<td className="border px-4 py-2">
											<Link to="/CreateBoost">
												<div className="text-center text-blue-500">
													<EditIcon />
												</div>
											</Link>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</div>
			</div>
		</>
	);
}

export default BoostList;
