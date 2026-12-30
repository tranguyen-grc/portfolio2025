// Pieces shared by the sandbox pop-ups, styled like a small printed photo card

// Picture in a white frame. `className` sets its shape, `position` which part shows.
export function FramedImage({ src, position = 'center', className = '' }) {
  return (
    <div className="rounded-[0.625rem] border border-[#e8e8e3] bg-[#fff] p-1 shadow-[0_2px_6px_rgb(35_35_35/0.1)]">
      <img
        src={src}
        alt=""
        draggable={false}
        style={{ objectPosition: position }}
        className={`w-full rounded-md object-cover ${className}`}
      />
    </div>
  );
}

// Outlined label
export function Tag({ icon, children }) {
  const Icon = icon;
  return (
    <span className="text-tiny-normal inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-[#e4e4de] bg-[#fff] px-2 py-1 text-[#232323]">
      {Icon && <Icon size={12} aria-hidden="true" />}
      {children}
    </span>
  );
}
