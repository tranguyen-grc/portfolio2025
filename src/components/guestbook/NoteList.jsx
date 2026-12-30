import BinaryText from './BinaryText';

const formatDate = (date) =>
  new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

export default function NoteList({ notes, show }) {
  return (
    <ul aria-hidden="true" className="flex flex-col gap-6">
      {notes.map(({ id, name, text, date }) => (
        <li key={id}>
          <p className="text-tiny-normal mb-1.5">
            {name}
            {date && <span className="opacity-75"> · {formatDate(date)}</span>}
          </p>
          <BinaryText text={text} show={show} />
        </li>
      ))}
    </ul>
  );
}
