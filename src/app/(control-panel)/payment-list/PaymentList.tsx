import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import { IoFilter } from "react-icons/io5";
import { Link } from "react-router";
function PaymentList(){
    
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
  {
    id: "2",
    customerName: "Bob",
    saleName: "Jane",
    service: "SEO",
    date: "2025-06-05",
    status: "Pending",
    payment: 150,
  },
  {
    id: "3",
    customerName: "Carol",
    saleName: "Max",
    service: "Hosting",
    date: "2025-06-04",
    status: "Failed",
    payment: 100,
  },
];
    return(
    <>
    <div className="w-full bg-amber-200 ">
        <h2 className="pl-6 text-2xl p-4 font-bold">Welcom Ninja Dashboard</h2>
    </div>
    <div className="mt-2 ml-6 ">
        <Link to="/Payment" className="no-underline">
          <button 
            className="border border-amber-50 bg-gray-50 text-2xl p-2 rounded-2xl"
          >
            Craete:Payment
          </button>
        </Link>
    </div>
    <div className=" w-full max-w-6xl mx-auto mt-4 bg-white p-6 shadow-lg rounded-xl">
       <div className="flex justify-between p-4">
         <h2 className="text-2xl font-bold mb-4">Payment List</h2>
         <IoFilter 
          className="size-5 text-yellow-500"
         />
       </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm text-left border border-gray-200">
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
                <td className="flex justify-around">
                    <Link to="/PaymentView"
                    className="no-underline"
                    >
                        <div className="text-green-500 text-xl ">
                            View
                        </div>
                    </Link>
                   <Link to="/Payment">
                        <div className="">
                        <MdEdit 
                        className="text-blue-500 text-10 size-5"
                        />
                        </div>
                   </Link>
                    <div>
                      <MdDelete 
                      className="text-red-500 size-5"
                      />
                    </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
        </>
    );
}
export default PaymentList;