// Label under an object on the sandbox board
export default function Caption({ as = 'p', children }) {
  const Tag = as;
  return <Tag className="text-sm-normal mt-2.5 text-center text-[var(--muted)]">{children}</Tag>;
}
