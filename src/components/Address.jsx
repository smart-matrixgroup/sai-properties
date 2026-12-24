import { addressLines } from '../data.js';

// The office address with a line break between its lines, as written in the admin panel.
// data-sm-address lets the admin preview open the address field when it is clicked.
export default function Address() {
  return <span data-sm-address="">{addressLines.map((l, i) => (i ? [<br key={i} />, l] : l))}</span>;
}
