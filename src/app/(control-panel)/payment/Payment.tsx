import { useState } from "react";
import { Link } from "react-router";
function Payment() {
  const [formData, setFormData] = useState({
    id: '',
    customerName: '',
    saleName: '',
    service: '',
    date: '',
    status: '',
    payment: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitting Payment:", formData);

    // Reset the form
    setFormData({
      id: '',
      customerName: '',
      saleName: '',
      service: '',
      date: '',
      status: '',
      payment: '',
    });
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-lg rounded-xl">
      <h2 className="text-2xl font-bold mb-6 text-center">Submit Payment</h2>
      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          type="text"
          name="id"
          placeholder="ID"
          value={formData.id}
          onChange={handleChange}
          required
          className="w-full p-2 border border-gray-300 rounded-md"
        />

        <input
          type="text"
          name="customerName"
          placeholder="Customer Name"
          value={formData.customerName}
          onChange={handleChange}
          required
          className="w-full p-2 border border-gray-300 rounded-md"
        />

        <input
          type="text"
          name="saleName"
          placeholder="Sale Name"
          value={formData.saleName}
          onChange={handleChange}
          required
          className="w-full p-2 border border-gray-300 rounded-md"
        />

        <input
          type="text"
          name="service"
          placeholder="Service"
          value={formData.service}
          onChange={handleChange}
          required
          className="w-full p-2 border border-gray-300 rounded-md"
        />

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
          className="w-full p-2 border border-gray-300 rounded-md"
        />

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          required
          className="w-full p-2 border border-gray-300 rounded-md"
        >
          <option value="">Select Status</option>
          <option value="Pending">Pending</option>
          <option value="Paid">Paid</option>
          <option value="Failed">Failed</option>
        </select>

        <input
          type="number"
          name="payment"
          placeholder="Payment Amount"
          value={formData.payment}
          onChange={handleChange}
          required
          className="w-full p-2 border border-gray-300 rounded-md"
        />
        <Link to="/PaymentList">
            
        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 transition"
        >
          Submit Payment
        </button>
        </Link>
      </form>
    </div>
  );
}

export default Payment;
