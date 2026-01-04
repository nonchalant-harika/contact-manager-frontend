import { useEffect, useState } from "react";
import axios from "axios";

function ContactForm({ selectedContact, refreshContacts, clearSelection }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  useEffect(() => {
    if (selectedContact) {
      setForm(selectedContact);
    }
  }, [selectedContact]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.phone) {
      alert("Name and Phone are required");
      return;
    }

    try {
      if (selectedContact) {
        await axios.put(
          `http://localhost:5000/api/contacts/${form._id}`,
          form
        );
        alert("Contact updated");
      } else {
        await axios.post("http://localhost:5000/api/contacts", form);
        alert("Contact saved");
      }

      setForm({ name: "", email: "", phone: "", message: "" });
      clearSelection();
      refreshContacts();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "30px" }}>
      <h2>{selectedContact ? "Edit Contact" : "Add Contact"}</h2>

      <input
        name="name"
        placeholder="Name *"
        value={form.name}
        onChange={handleChange}
      />
      <br />

      <input
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
      />
      <br />

      <input
        name="phone"
        placeholder="Phone *"
        value={form.phone}
        onChange={handleChange}
      />
      <br />

      <textarea
        name="message"
        placeholder="Message"
        value={form.message}
        onChange={handleChange}
      />
      <br />

      <button type="submit">
        {selectedContact ? "Update" : "Submit"}
      </button>

      {selectedContact && (
        <button type="button" onClick={clearSelection}>
          Cancel
        </button>
      )}
    </form>
  );
}

export default ContactForm;
