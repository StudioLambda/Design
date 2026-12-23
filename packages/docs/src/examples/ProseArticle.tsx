import { Prose } from '@studiolambda/design'

const html = `
<h1>How to true a wheel</h1>
<p>A wheel that wobbles is not broken. Its spokes pull unevenly, and a quarter of a turn at a time puts that right.</p>
<h2>What you need</h2>
<ol>
  <li>A spoke key that fits.</li>
  <li>Something that stays still beside the rim:
    <ul><li>a truing stand, or</li><li>a cable tie on the fork.</li></ul>
  </li>
</ol>
<h3>Find the wobble</h3>
<p>Spin the wheel and watch the gap. Mark the place where the rim comes closest.</p>
<blockquote><p>Small turns, and then spin it again. You can always do more.</p></blockquote>
<table>
  <thead><tr><th>The rim moves</th><th>Loosen</th><th>Tighten</th></tr></thead>
  <tbody>
    <tr><td>To the left</td><td>Left spokes</td><td>Right spokes</td></tr>
    <tr><td>To the right</td><td>Right spokes</td><td>Left spokes</td></tr>
  </tbody>
</table>
<pre><code>turns = wobble > 2 ? 0.5 : 0.25</code></pre>
<figure><img src="/hills.svg" alt="Three rows of hills under a low sun"><figcaption>Then go for a ride.</figcaption></figure>
<hr>
<p>Next: how to patch a tube.</p>
`

export function ProseArticle() {
  return <Prose dangerouslySetInnerHTML={{ __html: html }} />
}
