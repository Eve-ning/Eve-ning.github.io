<template>
  <div>
    <h1>What is being Score V1-ed?</h1>

    <p class="fw-bold">Take for example</p>

    <div class="card">
      <div class="card-header">Overwritten PP</div>
      <div class="card-body">
        <ul>
          <li>You get a <u>800K</u> Score, <b>95% Accuracy</b></li>
          <li>Next, you overwrote the score, with <u>850K</u>, but <b>94.50% Accuracy</b></li>
          <li>Because the system takes the highest <u>score</u>, but calculates pp with <b>accuracy</b>, you lost pp
          </li>
        </ul>
        <p>That is an example of being Score V1-ed, where you did better in score, but lost pp.</p>
      </div>
    </div>

    <div class="card">
      <div class="card-header">Missed PP</div>
      <div class="card-body">
        <ul>
          <li>You get a <u>850K</u> Score, <b>95% Accuracy</b></li>
          <li>Next, you failed to overwrite the score with <u>800K</u>, but <b>96% Accuracy</b></li>
          <li>Again, you missed out pp</li>
        </ul>
        <p>Here, because we failed to overwrite the score with better accuracy, you missed out pp.</p>
      </div>
    </div>
    <br>
    <p>
      Players often encounter it in osu!std, but not in osu!mania as our old algorithm used score.
    </p>
    <p>
      As we experience the new algorithm in its first weeks, we may ponder,
      how often do we expect to see this in osu!mania soon if this wasn't mitigated?
    </p>

    <h1>How common is it?</h1>
    <p>Based on a simulation on a dataset 2.6 million top-performance scores, we found that: </p>

    <div class="card">
      <div class="card-body">
        <ul>
          <li>If you played <u>Triumph & Regret [Regret]</u></li>
          <li>and scored <u>X</u> with <b>95.00% ± 0.10%</b> accuracy</li>
          <li>Afterwards, set a score <u>Y</u> with <b>96.00% ± 0.10%</b> accuracy</li>
          <li>You have a <b>6.7%</b> (1/15) chance of having score <u>Y</u> less than <u>X</u></li>
        </ul>

        <p><span class="badge bg-primary">Info</span> There are too little people with exactly 95.00% accuracy, thus I added a bit of a window</p>
      </div>
    </div>

    <h2>What does this mean?</h2>

    <p>
      <img
          alt=""
          class="img-fluid p-3 border border-3 my-3"
          src="@/views/Blog/rsc/006/tr_sv1.png"
      />
    </p>

    <p>Above is a frequency histogram, the height of the bars represent how often has that scored been
      achieved.</p>
    <p>For example, the blue graph represents scores achieved with 95.00% accuracy, orange for 96.00%</p>
    <p>This means, <u>some players</u> from the blue graph, achieved a higher score than those from the orange graph
      despite having 1.00% lower accuracy.</p>
    <p>If we picked a random player from each graph and compared their scores, there is a <b>6.7%</b> chance that the
      player with 95.00% accuracy has a higher score.</p>

    <h2>What about other maps?</h2>

    <p>I sorted the most played maps and compared the top 64.
      Their chance of ScoreV1-ing are shown above each histogram</p>
    <p><span class="badge bg-primary">Info</span> Note that I expanded the range a bit</p>

    <p>
      <img
          alt=""
          class="img-fluid p-3 border border-3 my-3"
          src="@/views/Blog/rsc/006/64_sv1.png"
      />
    </p>


    <p>As eye-candy, here's 256</p>

    <p>
      <img
          alt=""
          class="img-fluid p-3 border border-3 my-3"
          src="@/views/Blog/rsc/006/256_sv1.png"
      />
    </p>

    <h2>Is this happening?</h2>

    <p>
      As a member of the mania pp committee, I'm not sure. We implemented the pp algorithms with the idea that this
      would be mitigated, however some sources say otherwise. I hope for the best, but no guarantees.
    </p>

    <p>This blog post serves to educate the severity of this, and too, educate people on the power of data & statistics!</p>

  </div>
</template>


<script>
export default {
  name: "Blog006View",
};

</script>

<style scoped></style>
