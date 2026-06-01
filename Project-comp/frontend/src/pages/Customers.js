import React, {
  useEffect,
  useState,
  useCallback
} from "react";

import {
  Plus,
  Trash2,
  Users,
  X
} from "lucide-react";

import { toast } from "react-toastify";
import API from "../api";

const emptyForm = {
  full_name: "",
  email: "",
  phone: ""
};

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const fetchCustomers = useCallback(() => {
    setLoading(true);

    API.get("/customers")
      .then((res) => setCustomers(res.data))
      .catch(() =>
        toast.error("Failed to load customers")
      )
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    fetchCustomers();
  }, [fetchCustomers]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/customers", form);

      toast.success("Customer created");

      setShowModal(false);
      setForm(emptyForm);

      fetchCustomers();
    } catch (err) {
      toast.error(
        err.response?.data?.detail ||
        "Error saving customer"
      );
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this customer?"))
      return;

    try {
      await API.delete(`/customers/${id}`);

      toast.success("Customer deleted");

      fetchCustomers();
    } catch (err) {
      toast.error(
        err.response?.data?.detail ||
        "Error deleting customer"
      );
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>Customers</h1>

        <button
          className="btn btn-primary"
          onClick={() => {
            setForm(emptyForm);
            setShowModal(true);
          }}
        >
          <Plus size={16} />
          Add Customer
        </button>
      </div>

      <div className="card">
        {loading ? (
          <div className="loading">
            Loading...
          </div>
        ) : customers.length === 0 ? (
          <div className="empty-state">
            <Users size={48} />
            <p>No customers yet.</p>
          </div>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Full Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {customers.map((c) => (
                  <tr key={c.id}>
                    <td>{c.id}</td>
                    <td>{c.full_name}</td>
                    <td>{c.email}</td>
                    <td>{c.phone}</td>

                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() =>
                          handleDelete(c.id)
                        }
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

      {showModal && (
        <div
          className="modal-overlay"
          onClick={() => setShowModal(false)}
        >
          <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h2>Add Customer</h2>

              <button
                className="modal-close"
                onClick={() => setShowModal(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Full Name</label>

                <input
                  className="form-control"
                  required
                  value={form.full_name}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      full_name: e.target.value
                    })
                  }
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Email</label>

                  <input
                    className="form-control"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        email: e.target.value
                      })
                    }
                  />
                </div>

                <div className="form-group">
                  <label>Phone</label>

                  <input
                    className="form-control"
                    required
                    value={form.phone}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        phone: e.target.value
                      })
                    }
                  />
                </div>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="btn btn-primary"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}