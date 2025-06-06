import { FaBackward } from "react-icons/fa";
import { Link } from "react-router";
function PaymentView(){
    const payments = [
  {
    id: "1",
    customerName: "Alice",
    saleName: "John",
    service: "Web Design",
    date: "2025-06-06",
    status: "Paid",
    payment: 300,
  },
];
    return( 
 <>
     <div className="p-4 text-xl ">Welcom to List Payment by Cstomer </div>
     <div className="max-w-6xl mx-auto mt-6 bg-white p-6 shadow-lg rounded-xl">
      <div className="flex justify-between p-2">
        <h2 className="text-xl font-bold mb-4">Payment View Only</h2>
        <div>
           <Link to="/PaymentList">
             <FaBackward
                className="size-6 text-gray-950"
            />
           </Link>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-full text-sm text-left border border-gray-200">
          <thead className="bg-gray-100 text-gray-700 uppercase">
            <tr>
              <th className="px-4 py-2 border">ID</th>
              <th className="px-4 py-2 border">Customer</th>
              <th className="px-4 py-2 border">Sale</th>
              <th className="px-4 py-2 border">Service</th>
              <th className="px-4 py-2 border">Date</th>
              <th className="px-4 py-2 border">Status</th>
              <th className="px-4 py-2 border">Payment</th>
              <th className="px-4 py-2 border">Action</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((payment) => (
              <tr key={payment.id} className="border-t hover:bg-gray-50">
                <td className="px-4 py-2 border">{payment.id}</td>
                <td className="px-4 py-2 border">{payment.customerName}</td>
                <td className="px-4 py-2 border">{payment.saleName}</td>
                <td className="px-4 py-2 border">{payment.service}</td>
                <td className="px-4 py-2 border">{payment.date}</td>
                <td className="px-4 py-2 border">{payment.status}</td>
                <td className="px-4 py-2 border">${payment.payment}</td>
                <td className="px-4 py-2 border">Export</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
    </>
    );
}
export default PaymentView;