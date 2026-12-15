import { Link } from "react-router-dom";
import PageHeading from "@/components/app/PageHeading";
import SummaryCard from "@/components/app/SummaryCard";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/context/AuthContext";
import { useNotes } from "@/hooks/useNotes";

export default function Dashboard() {
  const { user } = useAuth();
  const { notes, loading, error } = useNotes(user.uid);
  const recent = notes.slice(0, 3);

  return (
    <div>
      <PageHeading title="Dashboard" description={`Welcome, ${user.email}`}>
        <Link to="/notes" className={buttonVariants()}>
          Manage notes
        </Link>
      </PageHeading>

      {error && (
        <Alert variant="destructive" className="mb-6">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        <SummaryCard title="Total notes" value={loading ? "..." : notes.length} hint="Notes saved in your workspace" />
        <SummaryCard
          title="Latest note"
          value={loading ? "..." : recent[0] ? "1" : "0"}
          hint={recent[0] ? recent[0].title : "No notes yet"}
        />
        <SummaryCard title="Account" value="Verified" hint="Institutional @ac.bd email" />
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Recent notes</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p className="text-sm text-muted-foreground">Loading notes...</p>
          ) : recent.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              You have no notes yet. Open <Link to="/notes" className="underline underline-offset-4">My Notes</Link> to add one.
            </p>
          ) : (
            <ul className="divide-y">
              {recent.map((note) => (
                <li key={note.id} className="py-3 first:pt-0 last:pb-0">
                  <p className="break-words font-medium">{note.title}</p>
                  <p className="line-clamp-2 break-words text-sm text-muted-foreground">{note.content}</p>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
