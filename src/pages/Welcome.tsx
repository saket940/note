import axios from "axios";
import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";


const API = "http://localhost:5000/api";

interface User {
  id: string;
  email: string;
}

interface Note {
  _id: string;
  text: string;
}

const Welcome = () => {
  const [user, setUser] = useState<User | null>(null);
  const [notes, setNotes] = useState<Note[]>([]);
  const [noteText, setNoteText] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      window.location.href = "/";
      return;
    }
    const decoded: any = jwtDecode(token);
    setUser({ id: decoded.id, email: decoded.email });
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const { data } = await axios.get(`${API}/notes`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setNotes(data);
    } catch {
      alert("Failed to load notes");
    }
  };

  const createNote = async () => {
    try {
      const { data } = await axios.post(
        `${API}/notes`,
        { text: noteText },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNotes([...notes, data]);
      setNoteText("");
    } catch {
      alert("Failed to create note");
    }
  };

  const deleteNote = async (id: string) => {
    try {
      await axios.delete(`${API}/notes/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setNotes(notes.filter((n) => n._id !== id));
    } catch {
      alert("Failed to delete note");
    }
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Welcome {user?.email}</h1>

      <div className="flex gap-2 mb-4">
        <input
          className="border p-2 flex-1 rounded"
          type="text"
          placeholder="Write a note..."
          value={noteText}
          onChange={(e) => setNoteText(e.target.value)}
        />
        <button className="bg-blue-500 text-white px-3 rounded" onClick={createNote}>
          Add
        </button>
      </div>

      <ul className="space-y-2">
        {notes.map((note) => (
          <li key={note._id} className="flex justify-between bg-gray-100 p-2 rounded">
            <span>{note.text}</span>
            <button className="text-red-500" onClick={() => deleteNote(note._id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Welcome;
