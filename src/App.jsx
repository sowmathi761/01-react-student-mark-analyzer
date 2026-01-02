import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

function App() {
  const [revenue, setRevenue] = useState(0);
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    fetch("/analytics/revenue")
      .then(res => res.json())
      .then(data => setRevenue(data[0]?.totalRevenue || 0));

    fetch("/analytics/top-customers")
      .then(res => res.json())
      .then(data => setCustomers(data));
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>📊 Analytics Dashboard</h1>

      <h2>Total Revenue</h2>
      <p style={{ fontSize: "20px", fontWeight: "bold" }}>
        ₹ {revenue}
      </p>

      <h2>Top Customers</h2>
      <ul>
  {customers.map((c, i) => (
    <li key={i} style={{ marginBottom: "12px" }}>
      <strong>{c.name}</strong><br />
      Total Spent: ₹ {c.totalSpent}<br />
      Products Bought: {c.productCount}<br />
      Items: {c.products.join(", ")}
    </li>
  ))}
</ul>


      <h2>Top Customers Bar Chart</h2>

      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <BarChart data={customers}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="totalSpent" fill="#4f46e5" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default App;
