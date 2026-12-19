export default function Block2() {
  return (
    <dialog className="reach" id="reach" aria-labelledby="reachT">
      <button className="reach__x" type="button" aria-label="Close">✕</button>
      {" "}
      <p className="reach__l" id="reachL" />
      {" "}
      <h2 className="reach__t" id="reachT" />
      {" "}
      <div className="reach__b">
        <a className="reach__a reach__a--main" id="reachA" target="_blank" rel="noopener" />
        <button className="reach__a" type="button" id="reachC">Copy</button>
        <a className="reach__a" id="reachB" />
      </div>
    </dialog>
  );
}
