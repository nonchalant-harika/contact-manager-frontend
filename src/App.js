import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [contacts, setContacts] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [editId, setEditId] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  // Fetch contacts
  const fetchContacts = async () => {
    const res = await axios.get("http://localhost:5000/api/contacts");
    setContacts(res.data);
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit form (Add / Update)
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.phone) return;

    if (editId) {
      await axios.put(
        `http://localhost:5000/api/contacts/${editId}`,
        formData
      );
      setSuccessMessage("Contact updated successfully");
    } else {
      await axios.post("http://localhost:5000/api/contacts", formData);
      setSuccessMessage("Contact added successfully");
    }

    setFormData({ name: "", email: "", phone: "", message: "" });
    setEditId(null);
    fetchContacts();

    setTimeout(() => setSuccessMessage(""), 2000);
  };

  // Edit contact
  const handleEdit = (contact) => {
    setFormData(contact);
    setEditId(contact._id);
  };

  // Delete contact (with confirm)
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this contact?"
    );

    if (!confirmDelete) return;

    await axios.delete(`http://localhost:5000/api/contacts/${id}`);
    fetchContacts();

    setSuccessMessage("Contact deleted successfully");
    setTimeout(() => setSuccessMessage(""), 2000);
  };

  return (
    <div className="app">

      <h1>Contact Manager</h1>

      {successMessage && (
  <div className="success">{successMessage}</div>
)}


      <h2>{editId ? "Edit Contact" : "Add Contact"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name *"
          value={formData.name}
          onChange={handleChange}
        />
        <br />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />
        <br />

        <input
          type="text"
          name="phone"
          placeholder="Phone *"
          value={formData.phone}
          onChange={handleChange}
        />
        <br />

        <textarea
          name="message"
          placeholder="Message"
          value={formData.message}
          onChange={handleChange}
        />
        <br />

       <button
  type="submit"
  className={editId ? "btn-update" : "btn-add"}
>
  {editId ? "Update" : "Add Contact"}
</button>


        {editId && (
          <button
            type="button"
            onClick={() => {
              setEditId(null);
              setFormData({
                name: "",
                email: "",
                phone: "",
                message: "",
              });
            }}
          >
            Cancel
          </button>
        )}
      </form>

      <h2>Saved Contacts</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Message</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {contacts.map((c) => (
            <tr key={c._id}>
              <td>{c.name}</td>
              <td>{c.email}</td>
              <td>{c.phone}</td>
              <td>{c.message}</td>
              <td>
                <button onClick={() => handleEdit(c)}>Edit</button>
                <button onClick={() => handleDelete(c._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
