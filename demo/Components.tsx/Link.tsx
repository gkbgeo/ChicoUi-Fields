
type TChicoLinkProps = {
  href: string;
  text: string;
  navFn: () => void;
};

export function ChicoLink({ href, text, navFn }: TChicoLinkProps) {
  return (
    <a
      href={href}
      onClick={(event) => {
        event.preventDefault();
        navFn();
      }}
    >
      {text}
    </a>
  );
}