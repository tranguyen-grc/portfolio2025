import { useId, useState } from 'react';
import BinaryText from './BinaryText';
import { PILL, PILL_DARK } from './styles';
import { clean, countLetters, fits, MAX_NAME, MAX_NOTE } from './text';
import { request } from './useGuestbook';
import { playSound } from '../../sound';

const FIELD =
  'text-rg-sm-normal text-black w-full rounded-xl border border-[var(--line-strong)] bg-[var(--raised)] px-3.5 py-2.5 outline-none transition-colors focus:border-[var(--ink)]';

function Field({ label, value, max, onChange, ...input }) {
  const id = useId();
  const count = countLetters(clean(value));
  const isTooLong = !fits(clean(value), max);
  return (
    <div>
      <div className="mb-1.5 flex justify-between">
        <label htmlFor={id} className="text-sm-medium text-black">
          {label}
        </label>
        <span
          className={`text-tiny-normal ${isTooLong ? 'text-[var(--error)]' : 'text-[var(--label)]'}`}
        >
          {isTooLong && 'Too long '}
          {count}/{max}
        </span>
      </div>
      <input
        id={id}
        type="text"
        required
        autoComplete="off"
        aria-invalid={isTooLong}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={FIELD}
        {...input}
      />
    </div>
  );
}

export default function NoteForm({ autoFocus, onClose }) {
  const [name, setName] = useState('');
  const [text, setText] = useState('');
  const [website, setWebsite] = useState('');
  const [status, setStatus] = useState('writing'); // writing, sending or sent
  const [error, setError] = useState('');

  const cleanName = clean(name);
  const cleanText = clean(text);
  const canSend = cleanName && cleanText && fits(cleanName, MAX_NAME) && fits(cleanText, MAX_NOTE);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!canSend || status === 'sending') return;
    setStatus('sending');
    setError('');
    try {
      await request({
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, text, website }),
      });
      setStatus('sent');
      playSound('sent');
    } catch (problem) {
      setError(problem.message);
      setStatus('writing');
    }
  };

  if (status === 'sent') {
    return (
      <div role="status" className="flex flex-col items-start gap-4">
        <BinaryText text={cleanText} show="digits" />
        <p className="text-rg-sm-normal text-black">
          Thanks, {cleanName}! Your note will show up here once I approve it.
        </p>
        <button type="button" onClick={onClose} className={PILL}>
          Done
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-[1fr_2fr]">
        <Field label="Name" value={name} max={MAX_NAME} onChange={setName} autoFocus={autoFocus} />
        <Field label="Note" value={text} max={MAX_NOTE} onChange={setText} />
      </div>

      {/* Left empty by people, filled in by bots */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>

      {cleanText && <BinaryText text={cleanText} show="flip" />}

      <p className="text-sm-normal text-[var(--muted)]">
        Notes are public, and anyone can decode them. Yours will show up once I approve it.
      </p>
      {error && (
        <p role="alert" className="text-sm-normal text-[var(--error)]">
          {error}
        </p>
      )}
      <div className="flex gap-2">
        <button type="submit" disabled={!canSend || status === 'sending'} className={PILL_DARK}>
          {status === 'sending' ? 'Sending' : 'Send note'}
        </button>
        <button type="button" onClick={onClose} className={PILL}>
          Cancel
        </button>
      </div>
    </form>
  );
}
