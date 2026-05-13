import { useState } from "react";
import PageHeader from "../components/PageHeader";
import { customers as initialCustomers } from "../data/customers";

export default function Customers() {
  const [data, setData] = useState(initialCustomers);
  const [showForm, setShowForm] = useState(false);

  return (
    <div>
      <PageHeader 
        title="Customers" 
        breadcrumb={["Dashboard", "Customer List"]}
      >
        <button 
          onClick={() => setShowForm(true)}
          className="bg-hijau text-white px-4 py-2 rounded-lg"
        >
          Add Customer
        </button>
      </PageHeader>

      {/* Table */}
      <div className="p-5 overflow-x-auto">
        <table className="w-full bg-white rounded-lg shadow">
          <thead>
            <tr className="text-left bg-gray-100">
              <th className="p-3">ID</th>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Phone</th>
              <th className="p-3">Loyalty</th>
            </tr>
          </thead>
          <tbody>
            {data.map((cust) => (
              <tr key={cust.id} className="border-b">
                <td className="p-3">{cust.id}</td>
                <td className="p-3">{cust.name}</td>
                <td className="p-3">{cust.email}</td>
                <td className="p-3">{cust.phone}</td>
                <td className="p-3">{cust.loyalty}</td>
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