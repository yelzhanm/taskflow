/** Reusable button. variant: 'primary' | 'secondary' | 'danger' */
export function Button({ variant = 'primary', children, ...props }) {
  return (
    <button className={`btn btn-${variant}`} {...props}>
      {children}
    </button>
  );
}
