import TagList from './TagList';

// Two-column grid of project facts, ending with skill tags if there are any.
// A value can be an array, shown one item per line.
export default function ProjectDetails({ details, skills }) {
  return (
    <dl className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2">
      {details.map(({ label, value }) => (
        <div key={label}>
          <dt className="mb-2 text-sm-normal text-[var(--label)]">{label}</dt>
          {[value].flat().map((line) => (
            <dd key={line} className="text-rg-sm-normal text-black">
              {line}
            </dd>
          ))}
        </div>
      ))}
      {skills && (
        <div>
          <dt className="mb-2 text-sm-normal text-[var(--label)]">Skills</dt>
          <dd>
            <TagList tags={skills} />
          </dd>
        </div>
      )}
    </dl>
  );
}
