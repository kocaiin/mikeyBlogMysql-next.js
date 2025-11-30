'use client'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify';

function Page() {

  const [messages, setMessages] = useState([]);

  const loadMessages = async () => {
    const res = await fetch("/api/messages");
    const data = await res.json();
    setMessages(data.messages || []);
  };

  const deleteMessage = async (id) => {
    const res = await fetch(`/api/messages?id=${id}`, { method: "DELETE" });
    const data = await res.json();   
    if (data.success) {
      toast.success("Message deleted successfully");
    } else {
      toast.error("Failed to delete message");
    }
    loadMessages();
  };

  useEffect(() => {
    loadMessages();
  }, []);

  return (
    <div className="p-5">
      <h1 className="text-2xl font-semibold mb-5">Messages</h1>

      {messages.length === 0 ? (
        <p>No messages found.</p>
      ) : (
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">ID</th>
              <th className="border p-2">Content</th>
              <th className="border p-2">Created At</th>
              <th className="border p-2">Action</th>
            </tr>
          </thead>

          <tbody>
            {messages.map(m => (
              <tr key={m.id}>
                <td className="border p-2">{m.id}</td>
                <td className="border p-2">{m.content}</td>
                <td className="border p-2">
                  {new Date(m.created_at).toLocaleString()}
                </td>
                <td className="border p-2">
                  <button
                    onClick={() => deleteMessage(m.id)}
                    className="bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Page;
