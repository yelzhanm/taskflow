/** Shown while data is loading (the "loading" state). */
export function Loader({ text = 'Loading...' }) {
  return (
    <div className="loader" role="status">
      <span className="spinner" />
      {text}
    </div>
  );
}
