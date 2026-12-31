import { useEffect, useState } from 'react';
import BackLink from '../components/BackLink';
import { PILL, PILL_DARK } from '../components/guestbook/styles';
import { request } from '../components/guestbook/useGuestbook';

const SAVED_PASSWORD = 'guestbook-password';

// Header values can't hold every letter, so the password is encoded
const signIn = (password) => ({ Authorization: `Bearer ${encodeURIComponent(password)}` });

function NoteList({ title, empty, notes, busy, onAction, canApprove }) {
  return (
    <section>
      <h2 className="serif-heading text-black mb-3">
        {title} ({notes.length})
      </h2>
      {notes.length === 0 && <p className="text-rg-sm-normal text-[var(--muted)]">{empty}</p>}
      <ul className="flex flex-col gap-2">
        {notes.map(({ id, name, text, date }) => (
          <li
            key={id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[var(--raised)] p-4 shadow-[inset_0_0_0_1px_var(--line)]"
          >
            <div className="min-w-0">
              <p className="text-rg-sm-normal text-black break-words">{text}</p>
              <p className="text-tiny-normal mt-1 text-[var(--label)]">
                {name} · {new Date(date).toLocaleString('en-US')}
              </p>
            </div>
            <div className="flex gap-2">
              {canApprove && (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => onAction(id, 'approve')}
                  className={PILL_DARK}
                >
                  Approve
                </button>
              )}
              <button
                type="button"
                disabled={busy}
                onClick={() => {
                  if (window.confirm(`Delete the note from ${name}?`)) onAction(id, 'delete');
                }}
                className={PILL}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

// Where Tra approves new notes. Nothing links here, and the server checks the password.
export default function GuestbookReview() {
  const [password, setPassword] = useState('');
  const [notes, setNotes] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const run = async (task) => {
    setBusy(true);
    setError('');
    try {
      await task();
    } catch (problem) {
      setError(problem.message);
    }
    setBusy(false);
  };

  const load = async (withPassword) => {
    setNotes(await request({ headers: signIn(withPassword) }, '?review'));
    sessionStorage.setItem(SAVED_PASSWORD, withPassword);
  };

  useEffect(() => {
    document.title = 'Tra Nguyen | Review notes';
    const saved = sessionStorage.getItem(SAVED_PASSWORD);
    if (!saved) return;
    setPassword(saved);
    run(() => load(saved));
  }, []);

  const handleAction = (id, action) =>
    run(async () => {
      await request({
        method: 'PATCH',
        headers: { ...signIn(password), 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, action }),
      });
      await load(password);
    });

  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-8 px-6 py-[5rem]">
      <meta name="robots" content="noindex" />
      <div>
        <div className="mb-6">
          <BackLink to="/guestbook" page="Guestbook" />
        </div>
        <h1 className="serif-title text-black">Review notes</h1>
      </div>

      {!notes && (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            run(() => load(password));
          }}
          className="flex flex-wrap gap-2"
        >
          <input
            type="password"
            required
            aria-label="Password"
            placeholder="Password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="text-rg-sm-normal text-black rounded-full border border-[var(--line-strong)] bg-[var(--raised)] px-4 py-2"
          />
          <button type="submit" disabled={busy} className={PILL_DARK}>
            Open
          </button>
        </form>
      )}

      {error && (
        <p role="alert" className="text-rg-sm-normal text-[var(--error)]">
          {error}
        </p>
      )}

      {notes && (
        <>
          <NoteList
            title="Waiting"
            empty="No new notes."
            notes={notes.pending}
            busy={busy}
            onAction={handleAction}
            canApprove
          />
          <NoteList
            title="On the wall"
            empty="Nothing approved yet."
            notes={notes.approved}
            busy={busy}
            onAction={handleAction}
          />
        </>
      )}
    </main>
  );
}
