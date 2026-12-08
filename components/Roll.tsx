/*
 * Text "roll" on hover: the label slides up and an identical copy slides in
 * from below. Put it inside any element that has the `group` class.
 * (No letter-splitting, so Persian joins stay intact.)
 */
export default function Roll({ children }: { children: string }) {
  return (
    <span className="relative inline-flex overflow-hidden py-0.5 align-middle">
      <span className="block transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] group-hover:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden
        className="absolute inset-0 block translate-y-full py-0.5 transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] group-hover:translate-y-0"
      >
        {children}
      </span>
    </span>
  );
}
