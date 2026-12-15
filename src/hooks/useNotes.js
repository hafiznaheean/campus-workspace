import { useCallback, useEffect, useState } from "react";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "@/firebase";
import { friendlyError } from "@/lib/authErrors";

// All Firestore access for the single "notes" collection lives here.
// Every query is limited to the signed-in user's UID.
export function useNotes(uid) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(
    async (showSpinner = false) => {
      if (!uid) return;
      if (showSpinner) setLoading(true);
      setError("");
      try {
        const q = query(collection(db, "notes"), where("userId", "==", uid));
        const snapshot = await getDocs(q);
        const result = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
        // Newest first (sorted here so no Firestore composite index is needed).
        result.sort(
          (a, b) => (b.createdAt?.toMillis?.() ?? 0) - (a.createdAt?.toMillis?.() ?? 0)
        );
        setNotes(result);
      } catch (err) {
        setError(friendlyError(err));
      } finally {
        setLoading(false);
      }
    },
    [uid]
  );

  useEffect(() => {
    load(true);
  }, [load]);

  // Each action returns true on success and false on failure.
  async function addNote({ title, content }) {
    setError("");
    try {
      await addDoc(collection(db, "notes"), {
        title: title.trim(),
        content: content.trim(),
        userId: uid,
        createdAt: serverTimestamp(),
      });
      await load();
      return true;
    } catch (err) {
      setError(friendlyError(err));
      return false;
    }
  }

  async function updateNote(id, { title, content }) {
    setError("");
    try {
      await updateDoc(doc(db, "notes", id), {
        title: title.trim(),
        content: content.trim(),
      });
      await load();
      return true;
    } catch (err) {
      setError(friendlyError(err));
      return false;
    }
  }

  async function deleteNote(id) {
    setError("");
    try {
      await deleteDoc(doc(db, "notes", id));
      await load();
      return true;
    } catch (err) {
      setError(friendlyError(err));
      return false;
    }
  }

  return { notes, loading, error, reload: () => load(true), addNote, updateNote, deleteNote };
}
