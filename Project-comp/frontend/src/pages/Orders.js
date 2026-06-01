import React, { useEffect, useState, useCallback } from "react";
import { Plus, Trash2, Eye, X, ShoppingCart } from "lucide-react";
import { toast } from "react-toastify";
import API from "../api";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showCreate, setShowCreate] = useState(false);
  const [showDetail, setShowDetail] = useState(null);

  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);

  const [selectedCustomer, setSelectedCustomer] = useState("");
  const [items, setItems] = useState([
    { product_id: "", quantity: "1" },
  ]);

  const fetchOrders = useCallback(() => {
    setLoading(true);

    API.get("/orders")
      .then((res) => setOrders(res.data))
      .catch(() => toast.error("Failed to load orders"))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const openCreate = async () => {
    try {
      const [custRes, prodRes] = await Promise.all([
        API.get("/customers"),
        API.get("/products"),
      ]);

      setCustomers(custRes.data);
      setProducts(prodRes.data);

      setSelectedCustomer("");
      setItems([{ product_id: "", quantity: "1" }]);

      setShowCreate(true);
    } catch {
      toast.error("Failed to load data for order creation");
    }
  };

  const addItem = () => {
    setItems([
      ...items,
      { product_id: "", quantity: "1" },
    ]);
  };

  const removeItem = (idx) => {
    setItems(items.filter((_, i) => i !== idx));
  };

  const updateItem = (idx, field, value) => {
    const updated = [...items];
    updated[idx][field] = value;
    setItems(updated);
  };

  const handleCreateOrder = async (e) => {
    e.preventDefault();

    const payload = {
      customer_id: parseInt(selectedCustomer, 10),
      items: items.map((i) => ({
        product_id: parseInt(i.product_id, 10),
        quantity: parseInt(i.quantity, 10),
      })),
    };

    try {
      await API.post("/orders", payload);

      toast.success("Order created");
      setShowCreate(false);
      fetchOrders();
    } catch (err) {
      toast.error(
        err.response?.data?.detail || "Error creating order"
      );
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this order?")) return;

    try {
      await API.delete(`/orders/${id}`);

      toast.success("Order deleted");
      fetchOrders();
    } catch (err) {
      toast.error(
        err.response?.data?.detail || "Error deleting order"
      );
    }
  };

  const viewDetail = async (id) => {
    try {
      const res = await API.get(`/orders/${id}`);
      setShowDetail(res.data);
    } catch {
      toast.error("Failed to load order details");
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>Orders</h1>

        <button
          className="btn btn-primary"
          onClick={openCreate}
        >
          <Plus size={16} /> Create Order
        </button>
      </div>

      <div className="card">
        {loading ? (
          <div className="loading">Loading...</div>
        ) : orders.length === 0 ? (
          <div className="empty-state">
            <ShoppingCart size={48} />
            <p>No orders yet.</p>
          </div>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Customer</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {orders.map((o) => (
                  <tr key={o.id}>
                    <td>{o.id}</td>

                    <td>
                      {o.customer_name || `#${o.customer_id}`}
                    </td>

                    <td>{o.items.length}</td>

                    <td>${o.total_amount.toFixed(2)}</td>

                    <td>
                      <span className="badge badge-success">
                        {o.status}
                      </span>
                    </td>

                    <td>
                      {new Date(
                        o.created_at
                      ).toLocaleDateString()}
                    </td>

                    <td>
                      <button
                        className="btn btn-outline btn-sm"
                        onClick={() => viewDetail(o.id)}
                        style={{ marginRight: 6 }}
                      >
                        <Eye size={14} />
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(o.id)}
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Create Order Modal */}
      {showCreate && (
        <div
          className="modal-overlay"
          onClick={() => setShowCreate(false)}
        >
          <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: 600 }}
          >
            <div className="modal-header">
              <h2>Create Order</h2>

              <button
                className="modal-close"
                onClick={() => setShowCreate(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCreateOrder}>
              <div className="form-group">
                <label>Customer</label>

                <select
                  className="form-control"
                  required
                  value={selectedCustomer}
                  onChange={(e) =>
                    setSelectedCustomer(e.target.value)
                  }
                >
                  <option value="">
                    Select customer...
                  </option>

                  {customers.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.full_name} ({c.email})
                    </option>
                  ))}
                </select>
              </div>

              <label
                style={{
                  fontWeight: 600,
                  fontSize: "0.875rem",
                }}
              >
                Order Items
              </label>

              {items.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    gap: 8,
                    alignItems: "flex-end",
                    marginTop: 8,
                  }}
                >
                  <div style={{ flex: 2 }}>
                    <select
                      className="form-control"
                      required
                      value={item.product_id}
                      onChange={(e) =>
                        updateItem(
                          idx,
                          "product_id",
                          e.target.value
                        )
                      }
                    >
                      <option value="">
                        Select product...
                      </option>

                      {products.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                          {" "}
                          (Stock: {p.quantity})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div style={{ flex: 1 }}>
                    <input
                      className="form-control"
                      type="number"
                      min="1"
                      required
                      placeholder="Qty"
                      value={item.quantity}
                      onChange={(e) =>
                        updateItem(
                          idx,
                          "quantity",
                          e.target.value
                        )
                      }
                    />
                  </div>

                  {items.length > 1 && (
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => removeItem(idx)}
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>
              ))}

              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={addItem}
                style={{ marginTop: 12 }}
              >
                <Plus size={14} />
                Add Item
              </button>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setShowCreate(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="btn btn-primary"
                >
                  Place Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

           {/* Order Detail Modal */}
      {showDetail && (
        <div
          className="modal-overlay"
          onClick={() => setShowDetail(null)}
        >
          <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: 600 }}
          >
            <div className="modal-header">
              <h2>Order #{showDetail.id}</h2>

              <button
                className="modal-close"
                onClick={() => setShowDetail(null)}
              >
                <X size={20} />
              </button>
            </div>

            <p>
              <strong>Customer:</strong>{" "}
              {showDetail.customer_name ||
                `#${showDetail.customer_id}`}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              <span className="badge badge-success">
                {showDetail.status}
              </span>
            </p>

            <p>
              <strong>Date:</strong>{" "}
              {new Date(
                showDetail.created_at
              ).toLocaleString()}
            </p>

            <p style={{ marginBottom: 16 }}>
              <strong>Total:</strong> $
              {showDetail.total_amount.toFixed(2)}
            </p>

            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Unit Price</th>
                    <th>Qty</th>
                    <th>Subtotal</th>
                  </tr>
                </thead>

                <tbody>
                  {showDetail.items.map((item) => (
                    <tr key={item.id}>
                      <td>
                        {item.product_name ||
                          `Product #${item.product_id}`}
                      </td>

                      <td>
                        ${item.unit_price.toFixed(2)}
                      </td>

                      <td>{item.quantity}</td>

                      <td>
                        ${item.subtotal.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="modal-actions">
              <button
                className="btn btn-outline"
                onClick={() => setShowDetail(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}