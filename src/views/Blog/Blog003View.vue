<template>
  <div>
    <h1>Prerequisites</h1>
    You'd need to have a decent understanding of the following.
    <ul>
      <li>Laplace Transformation</li>
      <li>Inverse Laplace Transformation</li>
      <li>Kirchoff&#39;s Loop Laws</li>
      <li>Inductor Equation</li>
      <li>Capacitor Equation</li>
    </ul>
    <h1 id="tl-dr">TL;DR</h1>
    <p>This is grossly simplified as a cheatsheet.</p>
    <p>We denote a <strong>Laplace Transform of \(f(t)\)</strong> as</p>
    <p>$$\mathcal{L}{f(t)} = F(s)$$</p>
    <p>$$\mathcal{L}^{-1}{F(s)} = f(t)$$</p>
    <table class="table">
      <thead>
        <tr>
          <th>Type</th>
          <th>t-domain</th>
          <th>s-domain</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Resistor</td>
          <td>\(x\Omega\)</td>
          <td>\(x\)</td>
        </tr>
        <tr>
          <td>Ind. Voltage Source</td>
          <td>\(xV\)</td>
          <td>\(x/s\)</td>
        </tr>
        <tr>
          <td>Ind. Current Source</td>
          <td>\(xA\)</td>
          <td>\(x/s\)</td>
        </tr>
        <tr>
          <td>Inductor</td>
          <td>\(xH\)</td>
          <td>\(x*s\)</td>
        </tr>
        <tr>
          <td>Capacitor</td>
          <td>\(xF\)</td>
          <td>\(1/xs\)</td>
        </tr>
      </tbody>
    </table>
    <h1 id="introduction">Introduction</h1>

    <p>Laplace Transform makes analysing a circuit much easier.</p>
    <p>Consider the following. We will use mesh-analysis to work this out:</p>

    <p><strong>Original Circuit</strong></p>

    <pre><code>+--------{25H}--------+
|<span class="hljs-string">          →          </span>|
|<span class="hljs-string">        ↑ 1 ↓        </span>|
|<span class="hljs-string">          ←          </span>|
+-------<span class="hljs-variable">&lt;6.25F&gt;</span>-------+
|<span class="hljs-string">          →          </span>|
|<span class="hljs-string">        ↑ 2 ↓        </span>|
|<span class="hljs-string">          ←          </span>|
+--[800Ω]--[+ 30V -]--+
</code></pre>
    <p>
      \(Loop
      1\rightarrow-25\frac{di_1(t)}{dt}-\frac{1}{6.25}\int_{0^-}^{\inf}\frac{d(i_1(t)-i_2(t))}{dt}dt=0\)
    </p>
    <p>
      \(Loop
      2\rightarrow-\frac{1}{6.25}\int_{0^-}^{\inf}\frac{d(i_2(t)-i_1(t))}{dt}dt+30-800i_2(t)=0\)
    </p>
    <p>
      Forget Loop 2, Loop 1 is already daunting to calculate. This should be
      enough reason to want to learn Laplace.
    </p>
    <hr />
    <p>
      The Laplace transformation transforms from the
      <strong>t-domain</strong> to the <strong>s-domain</strong>.
    </p>
    <p>
      In other words, we transform something in terms of
      <strong>time</strong> to <strong>frequency</strong>.
    </p>
    <p><strong>Laplace Circuit</strong></p>
    <pre><code>+--------{25s}--------+
|<span class="hljs-string">          →          </span>|
|<span class="hljs-string">        ↑*1*↓        </span>|
|<span class="hljs-string">          ←          </span>|
+-----<span class="hljs-variable">&lt;1/(6.25s)&gt;</span>-----+
|<span class="hljs-string">          →          </span>|
|<span class="hljs-string">        ↑*2*↓        </span>|
|<span class="hljs-string">          ←          </span>|
+--[800]--[+ 30/s -]--+
</code></pre>
    <p><em>Notes</em>:</p>
    <ul>
      <li>Currents are also <strong>Laplace Transformed</strong></li>
      <li>
        Assumption that Capacitor and Inductor aren&#39;t charged before $0^-$
      </li>
      <li>Detailed explanation of transformation later</li>
    </ul>

    <p>\(Loop 1\rightarrow-25s*I_1(s)-\frac{I_1(s)-I_2(s)}{6.25s}=0\)</p>
    <p>
      \(Loop
      2\rightarrow-\frac{I_2(s)-I_1(s)}{6.25s}+\frac{30}{s}-800*I_2(s)=0\)
    </p>

    <p>
      Looks simpler, but now we have an extra variable <strong>s</strong> in
      there.
    </p>
    <p>
      The main goal is the express everything that you need in terms of
      <strong>s</strong>, and decompose the fraction.
    </p>
    <p>I&#39;ll do \(i_1\):</p>
    <p>$$I_1(s)= \frac{0.0125}{s+160}-\frac{0.05}{s+40}+\frac{0.0375}{s}$$</p>
    <p>
      $$\mathcal{L}^{-1}{I_1(s)}=
      \mathcal{L}^{-1}\bigg(\frac{0.0125}{s+160}\bigg) -
      \mathcal{L}^{-1}\bigg(\frac{0.05}{s+40}\bigg) +
      \mathcal{L}^{-1}\bigg(\frac{0.0375}{s}\bigg)$$
    </p>
    <p>$$i_1(t) = \left[0.0125e^{-160t}-0.05e^{-40t}+0.0375\right]u(t)$$</p>

    <p>We can find the voltage of the inductor</p>

    <p>\(L\frac{di1(t)}{dt} = v_{ind.} = 50e^{-40t}-50e^{-160t}\)</p>

    <h1>Proofs</h1>

    <p>To understand why it works, let&#39;s look at the equations</p>

    <h2>Resistor</h2>

    <p>$$v(t) = r * i(t)$$</p>

    <p>$$\mathcal{L}{v(t)} = \mathcal{L}{r*i(t)}$$</p>

    <p>$$\mathcal{L}{v(t)} = r*\mathcal{L}{i(t)}$$</p>

    <p>$$V(s) = r*I(s)$$</p>

    <h2>Voltage Source</h2>

    <p>$$v(t) = v$$</p>

    <p>$$\mathcal{L}{v(t)} = \mathcal{L}{v}$$</p>

    <p>$$V(s) = \frac{v}{s}$$</p>

    <p>
      <em
        >Transforming a Current Source to a Voltage Source would make analysis
        easier</em
      >
    </p>
    <h2>Inductor</h2>
    <p>
      $$\begin{align} v(t) &= L*\frac{di(t)}{dt}\\ \mathcal{L}{v(t)} &=
      \mathcal{L}\bigg(L*\frac{di(t)}{dt}\bigg) \\ V(s) &=
      L\mathcal{L}\bigg(\frac{di(t)}{dt}\bigg) \\ &\stackrel{(1)}{=} L
      \left[s*I(s)-i(0^-)\right] \\ V(s) &= LsI(s)-Li(0^-) \end{align}$$
    </p>
    <h2>Capacitor</h2>
    <p>
      $$ \begin{align} i(t) &= C*\frac{dv(t)}{dt} \\ \mathcal{L}{i(t)} &=
      \mathcal{L}\bigg(C*\frac{dv(t)}{dt}\bigg) \\ I(s) &=
      C\mathcal{L}\bigg(\frac{dv(t)}{dt}\bigg) \\ &\stackrel{(1)}{=} C
      \left[s*V(s)-v(0^-)\right] \\ I(s) &= CsV(s)-Cv(0^-) \\ V(s) &=
      \frac{I(s)+Cv(0^-)}{Cs} \\ &= \frac{I(s)}{Cs} + \frac{v(0^-)}{s}
      \end{align} $$
    </p>

    <p><strong>Laplace of a Derivative (1)</strong></p>
    <p>Using the Identity:</p>
    <p>$$s\mathcal{L}{f(t)}=\mathcal{L}{f^{\prime}(t)}+f(0^-)$$</p>
    <p>We have</p>
    <p>$$\mathcal{L}{f^{\prime}(t)} = s\mathcal{L}{f(t)}-f(0^-)$$</p>
    <h2 id="putting-it-into-a-circuit">Putting it into a Circuit</h2>
    <p>
      Notice that we expressed everything in <strong>Voltage</strong> (excluding
      current source), this is so that we can insert them in easily.
    </p>
    <ul>
      <li>\(V_0, v_0\) are grounds</li>
    </ul>
    <h3 id="resistor">Resistor</h3>
    <p>$$v(t) = r * i(t)$$</p>
    <p>$$V(s) = r * I(s)$$</p>
    <pre><code> v        v       V       V
<span class="hljs-string">[0]</span>      <span class="hljs-string">[a]</span>     <span class="hljs-string">[0]</span>     <span
        class="hljs-string">[a]</span>
 +--<span class="hljs-string">[xΩ]</span>--+       +--<span class="hljs-string">[x]</span>--+
    &lt;---      =      &lt;--
    i(t)             I(t)
</code></pre>
    <p>
      Note that if you measure $v_a$ and $V_a$, they tally with the
      transformation.
    </p>
    <h3 id="voltage-source">Voltage Source</h3>
    <p>$$v(t) = v$$</p>
    <p>$$V(s) = \frac{v}{s}$$</p>
    <pre><code> v            v       V         V
<span class="hljs-string">[0]</span>          <span class="hljs-string">[a]</span>     <span
        class="hljs-string">[0]</span>       <span class="hljs-string">[a]</span>
 +--<span class="hljs-string">[- xV +]</span>--+   =   +--<span class="hljs-string">[x/s]</span>--+
    &lt;-------             &lt;----
      i(t)                I(t)
</code></pre>
    <p>
      <em
        >Transforming a Current Source to a Voltage Source would make analysis
        easier</em
      >
    </p>
    <h3 id="inductor">Inductor</h3>
    <p>$$v(t) = L*\frac{di(t)}{dt}$$</p>
    <p>$$V(s) = LsI(s)-Li(0^-)$$</p>
    <pre><code> <span class="hljs-comment">v</span>        <span class="hljs-comment">v</span>       <span
      class="hljs-comment">V</span>                     <span class="hljs-comment">V</span>
<span class="hljs-title">[</span><span class="hljs-comment">0</span><span class="hljs-title">]</span>      <span
        class="hljs-title">[</span><span class="hljs-comment">a</span><span class="hljs-title">]</span>     <span
        class="hljs-title">[</span><span class="hljs-comment">0</span><span class="hljs-title">]</span>                   <span
        class="hljs-title">[</span><span class="hljs-comment">a</span><span class="hljs-title">]</span>
 <span class="hljs-literal">+</span><span class="hljs-literal">-</span><span class="hljs-literal">-</span><span
        class="hljs-comment">{xH}</span><span class="hljs-literal">-</span><span class="hljs-literal">-</span><span
        class="hljs-literal">+</span>   <span class="hljs-comment">=</span>   <span class="hljs-literal">+</span><span
        class="hljs-literal">-</span><span class="hljs-literal">-</span><span class="hljs-comment">{xs}</span><span
        class="hljs-literal">-</span><span class="hljs-literal">-</span><span class="hljs-title">[</span><span
        class="hljs-literal">+</span> <span class="hljs-comment">xi(0)</span> <span class="hljs-literal">-</span><span
        class="hljs-title">]</span><span class="hljs-literal">-</span><span class="hljs-literal">-</span><span
        class="hljs-literal">+</span>
    &lt;<span class="hljs-literal">-</span><span class="hljs-literal">-</span><span class="hljs-literal">-</span>             &lt;<span
        class="hljs-literal">-</span><span class="hljs-literal">-</span><span class="hljs-literal">-</span><span
        class="hljs-literal">-</span><span class="hljs-literal">-</span><span class="hljs-literal">-</span><span
        class="hljs-literal">-</span><span class="hljs-literal">-</span><span class="hljs-literal">-</span><span
        class="hljs-literal">-</span><span class="hljs-literal">-</span><span class="hljs-literal">-</span><span
        class="hljs-literal">-</span><span class="hljs-literal">-</span><span class="hljs-literal">-</span><span
        class="hljs-literal">-</span>
    <span class="hljs-comment">i(t)</span>                    <span class="hljs-comment">I(t)</span>
</code></pre>
    <p>Notes:</p>
    <ul>
      <li>The direction of the additional Voltage Source is important.</li>
      <li>If the Inductor starts with 0 current, then we can omit it.</li>
    </ul>
    <h3 id="capacitor">Capacitor</h3>
    <p>$$i(t) = C*\frac{dv(t)}{dt}$$</p>
    <p>
      $$V(s) = \frac{I(s)+Cv(0^-)}{Cs} = \frac{I(s)}{Cs} + \frac{v(0^-)}{s}$$
    </p>
    <pre><code> <span class="hljs-comment">v</span>        <span class="hljs-comment">v</span>       <span
      class="hljs-comment">V</span>                       <span class="hljs-comment">V</span>
<span class="hljs-title">[</span><span class="hljs-comment">0</span><span class="hljs-title">]</span>      <span
        class="hljs-title">[</span><span class="hljs-comment">a</span><span class="hljs-title">]</span>     <span
        class="hljs-title">[</span><span class="hljs-comment">0</span><span class="hljs-title">]</span>                     <span
        class="hljs-title">[</span><span class="hljs-comment">a</span><span class="hljs-title">]</span>
 <span class="hljs-literal">+</span><span class="hljs-literal">-</span><span class="hljs-literal">-</span>&lt;<span
        class="hljs-comment">xF</span>&gt;<span class="hljs-literal">-</span><span class="hljs-literal">-</span><span
        class="hljs-literal">+</span>   <span class="hljs-comment">=</span>   <span class="hljs-literal">+</span><span
        class="hljs-literal">-</span><span class="hljs-literal">-</span>&lt;<span
        class="hljs-comment">1/xs</span>&gt;<span class="hljs-literal">-</span><span class="hljs-literal">-</span><span
        class="hljs-title">[</span><span class="hljs-literal">-</span> <span class="hljs-comment">v(0)/s</span> <span
        class="hljs-literal">+</span><span class="hljs-title">]</span><span class="hljs-literal">-</span><span
        class="hljs-literal">-</span><span class="hljs-literal">+</span>
    &lt;<span class="hljs-literal">-</span><span class="hljs-literal">-</span><span class="hljs-literal">-</span>             &lt;<span
        class="hljs-literal">-</span><span class="hljs-literal">-</span><span class="hljs-literal">-</span><span
        class="hljs-literal">-</span><span class="hljs-literal">-</span><span class="hljs-literal">-</span><span
        class="hljs-literal">-</span><span class="hljs-literal">-</span><span class="hljs-literal">-</span><span
        class="hljs-literal">-</span><span class="hljs-literal">-</span><span class="hljs-literal">-</span><span
        class="hljs-literal">-</span><span class="hljs-literal">-</span><span class="hljs-literal">-</span><span
        class="hljs-literal">-</span><span class="hljs-literal">-</span><span class="hljs-literal">-</span><span
        class="hljs-literal">-</span>
    <span class="hljs-comment">i(t)</span>                     <span class="hljs-comment">I(t)</span>
</code></pre>
    <p>Notes:</p>
    <ul>
      <li>The direction of the additional Voltage Source is important.</li>
      <li>If the Capacitor starts with 0 voltage, then we can omit it.</li>
    </ul>

    <h1>Summary</h1>

    <p>As mentioned in the TL;DR</p>

    <p>At least you understand why now</p>

    <p>$$\mathcal{L}{f(t)} = F(s)$$</p>

    <p>$$\mathcal{L}^{-1}{F(s)} = f(t)$$</p>

    <table class="table">
      <thead>
        <tr>
          <th>Type</th>
          <th>t-domain</th>
          <th>s-domain</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Resistor</td>
          <td>\(x\Omega\)</td>
          <td>\(x\)</td>
        </tr>
        <tr>
          <td>Ind. Voltage Source</td>
          <td>\(xV\)</td>
          <td>\(x/s\)</td>
        </tr>
        <tr>
          <td>Ind. Current Source</td>
          <td>\(xA\)</td>
          <td>\(x/s\)</td>
        </tr>
        <tr>
          <td>Inductor</td>
          <td>\(xH\)</td>
          <td>\(x*s\)</td>
        </tr>
        <tr>
          <td>Capacitor</td>
          <td>\(xF\)</td>
          <td>\(1/xs\)</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "Blog003View",

  mounted() {
    const mathjax = document.createElement("script");
    mathjax.setAttribute(
      "src",
      "https://cdnjs.cloudflare.com/ajax/libs/mathjax/2.7.7/MathJax.js?config=TeX-MML-AM_CHTML"
    );
    mathjax.setAttribute("type", "text/javascript");
    document.head.appendChild(mathjax);

    // This will call MathJax to re-render the content again.
    const mathjaxconf = document.createElement("script");
    mathjaxconf.innerHTML = 'MathJax.Hub.Queue(["Typeset",MathJax.Hub]);';
    document.head.appendChild(mathjaxconf);
  },
});
</script>

<style scoped></style>
