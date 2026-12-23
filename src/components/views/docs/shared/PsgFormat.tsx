export function Table({ head, rows }: { head: [string, string]; rows: [string, string][] }) {
  return (
    <div className="ledger-scroll">
      <table className="ledger">
        <thead><tr><th>{head[0]}</th><th>{head[1]}</th></tr></thead>
        <tbody>
          {rows.map(([a, b]) => (
            <tr key={a}><td className="font-medium" style={{ width: '34%', minWidth: 120 }}>{a}</td><td>{b}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
