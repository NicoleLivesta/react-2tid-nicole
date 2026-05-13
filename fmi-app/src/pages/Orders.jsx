import { useState } from "react";
import PageHeader from "../components/PageHeader";
import { orders as initialOrders } from "../data/orders";

export default function Orders() {
  const [data, setData] = useState(initialOrders);
  const [showForm, setShowForm] = useState(false);

  return (
    <div>
      <PageHeader 
        title="Orders" 
        breadcrumb={["Dashboard", "Order List"]}
      >
        <button 
          onClick={() => setShowForm(true)}
          className="bg-hijau text-white px-4 py-2 rounded-lg"
        >
          Add Order
        </button>
      </PageHeader>

      {/* Table */}
      <div className="p-5 overflow-x-auto">
        <table className="w-full bg-white rounded-lg shadow">
          <thead>
            <tr className="text-left bg-gray-100">
              <th className="p-3">ID</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Status</th>
              <th className="p-3">Total</th>
              <th className="p-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {data.map((order) => (
              <tr key={order.id} className="border-b">
                <td className="p-3">{order.id}</td>
                <td className="p-3">{order.name}</td>
                <td className="p-3">{order.status}</td>
                <td className="p-3">Rp {order.total}</td>
                <td className="p-3">{order.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Form */}
      {showForm && (
        <div className="p-5">
          <input placeholder="Customer Name" className="border p-2 mr-2" />
          <button 
            onClick={() => setShowForm(false)}
            className="bg-hijau text-white px-4 py-2"
          >
            Submit
          </button>
        </div>
      )}
    </div>
  );
}