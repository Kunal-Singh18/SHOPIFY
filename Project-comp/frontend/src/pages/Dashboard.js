import React, { useEffect, useState } from "react";
import {
  Package,
  Users,
  ShoppingCart,
  AlertTriangle
} from "lucide-react";

import API from "../api";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/dashboard")
      .then((res) => setData(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="loading">
        Loading dashboard...
      </div>
    );
  }

  if (!data) {
    return (
      <div className="empty-state">
        <p>Unable to load dashboard data.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <h1>Dashboard</h1>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon blue">
            <Package size={24} />
          </div>

          <div className="stat-info">
            <h3>{data.total_products}</h3>
            <p>Total Products</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">
            <Users size={24} />
          </div>

          <div className="stat-info">
            <h3>{data.total_customers}</h3>
            <p>Total Customers</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange">
            <ShoppingCart size={24} />
          </div>

          <div className="stat-info">
            <h3>{data.total_orders}</h3>
            <p>Total Orders</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon red">
            <AlertTriangle size={24} />
          </div>

          <div className="stat-info">
            <h3>{data.low_stock_products.length}</h3>
            <p>Low Stock Items</p>
          </div>
        </div>
      </div>

      {data.low_stock_products.length > 0 && (
        <div className="card">
          <h2 style={{ marginBottom: 16 }}>
            Low Stock Products (≤ 10 units)
          </h2>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>SKU</th>
                  <th>Price</th>
                  <th>Qty</th>
                </tr>
              </thead>

              <tbody>
                {data.low_stock_products.map((p) => (
                  <tr key={p.id}>
                    <td>{p.name}</td>

                    <td>
                      <code>{p.sku}</code>
                    </td>

                    <td>
                      ${p.price.toFixed(2)}
                    </td>

                    <td>
                      <span
                        className={`badge ${
                          p.quantity === 0
                            ? "badge-warning"
                            : "badge-info"
                        }`}
                      >
                        {p.quantity}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}