// Label under an object on the sandbox board
export default function Caption({ children }) {
  return <p className="text-sm-normal mt-2.5 text-center text-[var(--muted)]">{children}</p>;
}
