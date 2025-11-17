export function Logo({ className, ...props }) {
  return (
    <img
      src="/images/new-sharpe-logo.svg"
      alt="Sharpe Labs"
      className={className}
      {...props}
    />
  )
}
