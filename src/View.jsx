/** Wraps the content of each page */
export default function View({ title, children }) {
  return (
    <>
      <header>
        <h1>{title}</h1>
      </header>
      <main>{children}</main>
    </>
  );
}
