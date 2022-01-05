<template>
  <div>
    <h1>Preface</h1>

    <p>
      This idea came about when teachers &amp; professors insists on calling it
      voltage levels, which lead to the question, why call it
      <strong>levels</strong>?
    </p>

    <p>Turns out, you can represent voltage with height!</p>

    <p>That leaves us with the question of how it's visualizable?</p>

    <h1 id="motivation">Motivation</h1>

    <img
      alt=""
      class="img-fluid p-3 border border-3 my-3"
      src="@/views/Blog/rsc/000/image1.png"
    />

    <p>Consider the above circuits in an <strong>ideal environment</strong>.</p>

    <p>At what voltage values would make these valid circuits?</p>

    <p>
      Without calculating anything, we can visualize which works. That's because
      we're going to visualize them
    </p>

    <p>
      <em
        >This doesn’t mean formulas are useless, they are required for a
        mathematically correct answer!</em
      >
    </p>

    <h1>3D Visualization Entrée</h1>

    <h2 id="example-1-1">Example 1.1</h2>

    <p>
      <img
        alt=""
        class="img-fluid p-3 border border-3 my-3"
        src="@/views/Blog/rsc/000/image2.png"
      />
    </p>

    <p>
      Let’s start by translating the circuit when we translate it into a 3D
      realm.
    </p>

    <p>
      The points indicated are matching, so you can visualize the
      transformation.
    </p>

    <p>
      Notice the slope of the diagram here represents the current, so the
      steeper the slope, the larger the current.
    </p>

    <h3>Rolling Ball</h3>

    <p>
      Think of an electron as a ball, then visualize it rolling down this
      circuit. However, it never speeds up, its speed is proportional to the
      slope.
    </p>

    <h3 id="-non-ideality-">“Non-Ideality”</h3>

    <p>
      As you may notice, if this were an <strong>ideal environment</strong>, the
      slopes be straight as ideal wires have <strong>zero resistance</strong>.
      So, what you’re seeing here is <strong>non-ideal.</strong>
    </p>

    <h3 id="energy-released">Energy Released</h3>

    <p>
      Since the electrons travel quickly down a straight slope, we can predict
      that the energy released is exceptionally large, which is true! The low
      resistance wire allows electrons to zip through the circuit without
      <strong>resistance</strong>.
    </p>

    <h2 id="example-1-2">Example 1.2</h2>

    <p>
      <img
        alt=""
        class="img-fluid p-3 border border-3 my-3"
        src="@/views/Blog/rsc/000/image3.png"
      />
    </p>

    <p>
      Before we get into resistors , let’s consider another example that we
      looked at before.
    </p>

    <p>
      <strong
        ><em>Which points should have the same voltage values?</em></strong
      >
    </p>

    <p>
      If we were to consider that we <strong>don’t want</strong> electrons
      speeding across wires, we must keep the slopes flat where there's no
      resistance.
    </p>

    <p>
      Hence, the only condition where it works is if both voltage sources have
      the same voltage difference!
    </p>

    <p>
      Consider the figure on the right, (1,2,3,8) and (4,5,6,7) are grouped on
      their respective voltage levels. Where (1,2,3,8) are on the ground level.
    </p>

    <h1 id="voltage-relativity">Voltage Relativity</h1>

    <p>
      A common question is <br />
      "Why can we just assign a random spot on the diagram as the ground?"<br />
      "What makes it a ground and why is voltage relative?"
    </p>

    <p>Consider the above diagram and compare it to this.</p>

    <p>
      <img
        alt=""
        class="img-fluid p-3 border border-3 my-3"
        src="@/views/Blog/rsc/000/image4.png"
      />
    </p>

    <p>
      Notice that if you’d just move the diagram <strong>up</strong>, you get a
      diagram with totally different level values.
    </p>

    <p>
      <i>Can we randomly assign a spot to be a “ground”?<br /></i>
      Yes, but make sure it's consistent!
    </p>

    <h1 id="resistor">Resistor</h1>

    <p>
      <img
        alt=""
        class="img-fluid p-3 border border-3 my-3"
        src="@/views/Blog/rsc/000/image5.png"
      />
    </p>

    <p>
      Consider the very first example again, what if we added an infinite amount
      of wire in that <strong>ideal environment</strong>?
    </p>

    <p>We will slow down the electron balls because the slope is so gentle!</p>
    <p>
      If we squish this infinite wire to a simple singular component, it can be
      thought of as a resistor
    </p>
    <p>
      <img
        alt=""
        class="img-fluid p-3 border border-3 my-3"
        src="@/views/Blog/rsc/000/image6.png"
      />
    </p>
    <p>
      A resistor <b>does not</b> provide a Voltage increase, it will only
      decrease voltage in the direction of the ball rolling (the current).
    </p>
    <p>
      In other words, if we flip the voltage source, the ball will start to roll
      in the other direction. The resistor will be flipped
      <b>due to the voltage</b>.
    </p>
    <h2 id="example-2-1">Example 2.1</h2>
    <p>
      <img
        alt=""
        class="img-fluid p-3 border border-3 my-3"
        src="@/views/Blog/rsc/000/image7.png"
      />
    </p>

    <p>Let’s start by trying out different circuits</p>
    <p>
      Drawing it out, it paints a simpler picture than that of a circuit
      diagram.
    </p>

    <p>
      The height is equivalent to the voltage, thus, to find
      <strong>any current</strong> through <strong>any resistor</strong>, you
      apply \(V = IR\) where \(V\) is the height.
    </p>

    <h2 id="example-2-2">Example 2.2</h2>
    <p>
      <img
        alt=""
        class="img-fluid p-3 border border-3 my-3"
        src="@/views/Blog/rsc/000/image8.png"
      />
    </p>

    <p>
      Sometimes, you may get the perspectives wrong like the following here.
      However, it's rarely intrusive as long as the components are there.
    </p>

    <p>Numbering landmarks on your diagram will help in complicated circuits</p>

    <h1>Working with Values</h1>

    <p>
      Up till now, we didn’t analyse circuits, let’s now look at some actual
      circuit analysis problems.
    </p>

    <p>
      We’ll look at a classical example of circuit analysis, then use our 3D
      model to verify,
    </p>

    <h2 id="example-3-1-classical-">Example 3.1 (Classical)</h2>

    <p>
      <img
        alt=""
        class="img-fluid p-3 border border-3 my-3"
        src="@/views/Blog/rsc/000/image9.png"
      />
    </p>

    <h3>Voltage</h3>

    <p>
      Since the voltage is divided between the 2 resistors, the voltage above
      the \(4\Omega\) resistor is \(\left( 3*\frac{4}{2 + 4} \right)V = 2V\).
    </p>

    <h3>Current</h3>

    <p>
      The current is just \(I = V/R\). \(I = \frac{3}{2 + 4}A = \frac{1}{2}A\).
    </p>

    <h2 id="example-3-1-model-">Example 3.1 (Model)</h2>

    <p>
      <img
        alt=""
        class="img-fluid p-3 border border-3 my-3"
        src="@/views/Blog/rsc/000/image10.png"
      />
    </p>

    <h3 id="voltage">Voltage</h3>

    <p>
      Notice how the \(4\Omega\) resistor is twice as tall as the \(2\Omega\)?
      It’s like how it has “double” the length of wire for the electron ball to
      roll through. We can visually calculate the voltage between the 2
      resistors.
    </p>
    <h3 id="current">Current</h3>
    <p>
      Current is the harder one to find visually since it doesn’t directly model
      it. However, as a rule of thumb:
    </p>

    <p><strong>Any node to any other node has the same current</strong>.</p>

    <p>
      That is, if your current doesn’t “split” it is guaranteed that the current
      is the same. See: <strong>Kirchhoff’s Current Law</strong>
    </p>

    <p>
      For this, we resort to Ohm’s law, which states \(I = V/R\). We can
      visualize the relative amount of “infinite length wires” each resistor
      uses, 2x and 4x. Since they are on the same loop, we can add them up and
      end up with a 6x “infinite length” loop.
    </p>
    <p>
      As a result, we get \(I = \frac{3V}{6X} = \frac{1}{2}*\frac{V}{X} \approx
      \frac{1}{2}A\).
    </p>
    <p>
      To make it more concrete, we can substitute x with \(\Omega\) to fit with
      Ohm’s law
    </p>
  </div>
</template>

<script lang="ts">
import { defineAsyncComponent, defineComponent } from "vue";

export default defineComponent({
  name: "Blog000",
  async mounted() {
    let mathjax = await document.createElement("script");
    mathjax.setAttribute(
      "src",
      "https://cdnjs.cloudflare.com/ajax/libs/mathjax/2.7.7/MathJax.js?config=TeX-MML-AM_CHTML"
    );
    mathjax.setAttribute("type", "text/javascript");
    document.head.appendChild(mathjax);

    // This will call MathJax to re-render the content again.
    let mathjaxconf = document.createElement("script");
    mathjaxconf.innerHTML = 'MathJax.Hub.Queue(["Typeset",MathJax.Hub]);';
    document.head.appendChild(mathjaxconf);
  },
});
</script>

<style scoped></style>
