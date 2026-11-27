export default function Bar({ p }) {
  return <div className="bar" role="progressbar" aria-valuenow={Math.round(p * 100)} aria-valuemin="0" aria-valuemax="100"><i style={{ width: Math.round(p * 100) + "%" }} /></div>;
}
