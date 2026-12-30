export default function TagList({ tags }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <li key={tag} className="text-sm-normal rounded-md bg-[#e6e6e1] px-2.5 py-1 text-black">
          {tag}
        </li>
      ))}
    </ul>
  );
}
