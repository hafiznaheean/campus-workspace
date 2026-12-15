import { useState } from "react";
import NoteForm from "@/components/app/NoteForm";
import NoteItem from "@/components/app/NoteItem";
import PageHeading from "@/components/app/PageHeading";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { useNotes } from "@/hooks/useNotes";

export default function Notes() {
  const { user } = useAuth();
  const { notes, loading, error, reload, addNote, updateNote, deleteNote } = useNotes(user.uid);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  function resetForm() {
    setTitle("");
    setContent("");
    setEditingId(null);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim() || !content.trim()) return;

    setSaving(true);
    setMessage("");
    const ok = editingId
      ? await updateNote(editingId, { title, content })
      : await addNote({ title, content });
    setSaving(false);

    if (ok) {
      setMessage(editingId ? "Note updated." : "Note saved.");
      resetForm();
    }
  }

  function handleEdit(note) {
    setEditingId(note.id);
    setTitle(note.title);
    setContent(note.content);
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDelete(id) {
    setMessage("");
    const ok = await deleteNote(id);
    if (ok) {
      setMessage("Note deleted.");
      if (id === editingId) resetForm();
    }
  }

  return (
    <div className="space-y-6">
      <PageHeading title="My Notes" description="Add, view, edit and remove your personal notes.">
        <Button variant="outline" onClick={reload}>
          Refresh
        </Button>
      </PageHeading>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      {message && (
        <Alert role="status">
          <AlertDescription>{message}</AlertDescription>
        </Alert>
      )}

      <NoteForm
        title={title}
        content={content}
        onTitleChange={setTitle}
        onContentChange={setContent}
        onSubmit={handleSubmit}
        onCancel={resetForm}
        isEditing={Boolean(editingId)}
        saving={saving}
      />

      <section aria-label="Saved notes" className="space-y-3">
        <h2 className="text-lg font-semibold">Saved notes ({notes.length})</h2>
        {loading ? (
          <p className="text-sm text-muted-foreground">Loading notes...</p>
        ) : notes.length === 0 ? (
          <p className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
            No notes yet. Add your first note using the form above.
          </p>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {notes.map((note) => (
              <NoteItem key={note.id} note={note} onEdit={handleEdit} onDelete={handleDelete} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
