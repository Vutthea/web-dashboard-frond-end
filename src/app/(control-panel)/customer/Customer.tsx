import { useState } from "react";
import { Link } from "react-router";
function Customer(){
    const [formData, setFormData]=useState({
        id:"",
        name:"",
        service:"",
        amount:"",
        price:"",
        status:" ",
        date:" ",
        payment:" "
    });
    const handleChange =(e)=>{
        const {name, value} = e.target;
        setFormData(prev => ({
            ...prev,
            [name]:value
        }));
    };

    const handleSubmit =(e) =>{
        e.preventDefault();
        console.log('Form submitted:', formData);
    };
    return(
        <>
           <div className="p-6 flex justify-between">
             <div className="p-4 text-2xl text-black">Welcom to Ninja Web Dashboard</div>
             <Link to="/CustomerList"
                className="no-underline"
             >
                <button className=" bg-gray-50 rounded-2xl transition duration-300 text-2xl text-green-500 border border-amber-100 p-2">
                    Customer:List
                </button>
             </Link>
           </div>
         
        <form
        onSubmit={handleSubmit}
        className=" w-full max-w-md mx-auto p-6 bg-white rounded-xl shadow-md space-y-4 m-6"
        >
        <div className="p-1 text-center font-bold text-black text-2xl">Input the record customer</div>
        <div>
            <label className="block mb-1 font-medium">ID</label>
            <input
            name="id"
            value={formData.id}
            onChange={handleChange}
            placeholder="ID"
            required
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
        </div>

        <div>
            <label className="block mb-1 font-medium">Name</label>
            <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Name"
            required
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
        </div>

        <div>
            <label className="block mb-1 font-medium">Service</label>
            <input
            name="service"
            value={formData.service}
            onChange={handleChange}
            placeholder="Service"
            required
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
        </div>

        <div>
            <label className="block mb-1 font-medium">Amount</label>
            <input
            name="amount"
            type="number"
            value={formData.amount}
            onChange={handleChange}
            placeholder="Amount"
            required
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
        </div>

        <div>
            <label className="block mb-1 font-medium">Price</label>
            <input
            name="price"
            type="number"
            step="0.01"
            value={formData.price}
            onChange={handleChange}
            placeholder="Price"
            required
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
        </div>

        <div>
            <label className="block mb-1 font-medium">Status</label>
            <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
            <option value="">Select Status</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
            </select>
        </div>

        <div>
            <label className="block mb-1 font-medium">Date</label>
            <input
            name="date"
            type="date"
            value={formData.date}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
        </div>

        <div>
            <label className="block mb-1 font-medium">Payment</label>
            <select
            name="payment"
            value={formData.payment}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
            <option value="">Select Payment Method</option>
            <option value="cash">Cash</option>
            <option value="card">Card</option>
            <option value="bank">Bank Transfer</option>
            </select>
        </div>

         <Link to="/CustomerList">
            <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-300"
                >
                Submit
            </button>
         </Link>
        </form>
        </>
);
}
export default Customer;