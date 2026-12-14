export default function PageHead({ title, subtitle }) {
  return <header className="page-head"><div className="container"><h1 className="fw-bold">{title}</h1>{subtitle && <p className="mb-0">{subtitle}</p>}</div></header>;
}
