import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function formatDate(timestamp) {
  const date = timestamp?.toDate?.();
  return date
    ? date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })
    : "";
}

export default function NoteItem({ note, onEdit, onDelete }) {
  // Two-step delete: first click asks for confirmation, second click deletes.
  const [confirming, setConfirming] = useState(false);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="break-words">{note.title}</CardTitle>
        {note.createdAt && (
          <p className="text-xs text-muted-foreground">{formatDate(note.createdAt)}</p>
        )}
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="whitespace-pre-wrap break-words text-sm leading-6 text-muted-foreground">
          {note.content}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          {confirming ? (
            <>
              <span className="text-sm">Delete this note?</span>
              <Button size="sm" variant="destructive" onClick={() => onDelete(note.id)}>
                Yes, delete
              </Button>
              <Button size="sm" variant="outline" onClick={() => setConfirming(false)}>
                Keep
              </Button>
            </>
          ) : (
            <>
              <Button size="sm" variant="outline" onClick={() => onEdit(note)}>
                Edit
              </Button>
              <Button size="sm" variant="destructive" onClick={() => setConfirming(true)}>
                Delete
              </Button>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
