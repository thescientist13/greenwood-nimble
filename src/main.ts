import {html} from 'nimble-html';

const colors = ['red', 'green', 'blue'];
const feeling = 'simplicity';
const key = Symbol();

document.body.append(
  ...html`
    <ul .onclick=${() => console.log(feeling)}>
      ${colors.map(c => html`<li>${c}</li>`)}
    </ul>
  `(key),
)