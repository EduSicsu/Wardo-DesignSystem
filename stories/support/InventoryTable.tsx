import { figmaUrl, inventory } from './counterparts';

export function InventoryTable() {
  return <>{Object.entries(inventory).map(([group, components]) => <section key={group}>
    <h2>{group}</h2>
    <table style={{ width: '100%' }}>
      <thead><tr><th scope="col">React</th><th scope="col">Figma</th><th scope="col">SwiftUI</th><th scope="col">Compose</th></tr></thead>
      <tbody>{Object.entries(components).map(([name, { figma, swiftUI, compose }]) => <tr key={name}>
        <td><code>{name}</code></td>
        <td>{figma ? <a href={figmaUrl(figma)} target="_blank" rel="noreferrer">{figma}</a> : '–'}</td>
        <td>{swiftUI ? <code>{swiftUI}</code> : '–'}</td>
        <td>{compose ? <code>{compose}</code> : '–'}</td>
      </tr>)}</tbody>
    </table>
  </section>)}</>;
}
