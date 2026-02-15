<template>
  <div>
    <p>
      This is an extension on the official StepMania Format Wiki:
      <a
          class="fw-bold text-decoration-none"
          href="https://github.com/stepmania/stepmania/wiki/sm"
      >GitHub</a
      >
    </p>
    <p>
      StepMania cannot have millisecond snapping because of the file format.
    </p>
    <p>It uses fractions of measures to time objects</p>

    <p>In <code>.sm</code>, measures are separated by commas.</p>
    <hr/>
    <p>In the following examples, every one of them is a single measure.</p>
    <p>The circles represent the rhythm.</p>

    <div class="row">
      <div class="col-md-4">
        <div class="card bg-light">
          <div class="card-header">Example 1</div>
          <div class="card-body">
            <h5 class="card-title">
              <i class="bi bi-circle-fill"></i>
              <i class="bi bi-circle"></i>
              <i class="bi bi-circle"></i>
              <i class="bi bi-circle-fill"></i>
            </h5>
            <div class="card-body px-0">
              <p class="font-monospace">
                0001<br/>
                0000<br/>
                0000<br/>
                1000
              </p>
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-4">
        <div class="card bg-light">
          <div class="card-header">Example 2</div>
          <div class="card-body">
            <h5 class="card-title">
              <i class="bi bi-circle-fill"></i>
              <i class="bi bi-circle"></i>
              <i class="bi bi-circle-fill"></i>
              <i class="bi bi-circle-fill"></i>
              <i class="bi bi-circle"></i>
              <i class="bi bi-circle-fill"></i>
            </h5>
            <div class="card-body px-0">
              <p class="font-monospace">
                0001<br/>
                0000<br/>
                0010<br/>
                0100<br/>
                0000<br/>
                1000
              </p>
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-4">
        <div class="card bg-light">
          <div class="card-header">Example 3</div>
          <div class="card-body">
            <h5 class="card-title">
              <i class="bi bi-circle-fill"></i>
              <i class="bi bi-circle"></i>
              ... 188 ...
              <i class="bi bi-circle"></i>
              <i class="bi bi-circle-fill"></i>
            </h5>
            <div class="card-body px-0">
              <p class="font-monospace">
                0001<br/>
                0000<br/>
                ... <br/>
                [188 More 0000]<br/>
                ... <br/>
                0000<br/>
                1000
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <p>It can go up to 192 divisions per measure.</p>
    <hr/>
    <h2 id="measure-resetting">Measure Resetting</h2>
    <p>
      Unlike some VSRGs, like osu!, StepMania BPM Changes do not reset the
      measure, it continues it.
    </p>
    <p>
      Consider a 4/4 metronome where you want to transition from 150 BPM to 300
      BPM on the 2nd measure, 2nd beat.
    </p>
    <p>The following illustrates the beat counts in osu!</p>
    <table class="table text-center">
      <tbody>
      <tr>
        <td>150 BPM</td>
        <td>1</td>
        <td>.</td>
        <td>2</td>
        <td>.</td>
        <td>3</td>
        <td>.</td>
        <td>4</td>
        <td>.</td>
        <td>1</td>
        <td>.</td>
        <td>2</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>300 BPM</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td>1</td>
        <td>2</td>
        <td>3</td>
        <td>4</td>
        <td>1</td>
        <td>2</td>
      </tr>
      <tr>
        <td>Measure</td>
        <td>1</td>
        <td>.</td>
        <td>.</td>
        <td>.</td>
        <td>.</td>
        <td>.</td>
        <td>.</td>
        <td>.</td>
        <td>2</td>
        <td>.</td>
        <td>3</td>
        <td>.</td>
        <td>.</td>
        <td>.</td>
        <td>4</td>
        <td>.</td>
      </tr>
      </tbody>
    </table>

    <p>In StepMania, the measure continues so you get</p>

    <table class="table text-center">
      <tbody>
      <tr>
        <td>150 BPM</td>
        <td>1</td>
        <td>.</td>
        <td>2</td>
        <td>.</td>
        <td>3</td>
        <td>.</td>
        <td>4</td>
        <td>.</td>
        <td>1</td>
        <td>.</td>
        <td>2</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>300 BPM</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td>2</td>
        <td>3</td>
        <td>4</td>
        <td>1</td>
        <td>2</td>
        <td>3</td>
      </tr>
      <tr>
        <td>Measure</td>
        <td>1</td>
        <td>.</td>
        <td>.</td>
        <td>.</td>
        <td>.</td>
        <td>.</td>
        <td>.</td>
        <td>.</td>
        <td>2</td>
        <td>.</td>
        <td>.</td>
        <td>.</td>
        <td>.</td>
        <td>3</td>
        <td>.</td>
        <td>.</td>
      </tr>
      </tbody>
    </table>

    <p>You add another BPM point so that the measure is reset correctly</p>

    <table class="table text-center">
      <tbody>
      <tr>
        <td>150 BPM</td>
        <td>1</td>
        <td>.</td>
        <td>2</td>
        <td>.</td>
        <td>3</td>
        <td>.</td>
        <td>4</td>
        <td>.</td>
        <td>1</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>600 BPM</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td>1</td>
        <td>3</td>
        <td>1</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>300 BPM</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td>1</td>
        <td>2</td>
        <td>3</td>
        <td>4</td>
        <td>1</td>
        <td>2</td>
      </tr>
      <tr>
        <td>Measure</td>
        <td>1</td>
        <td>.</td>
        <td>.</td>
        <td>.</td>
        <td>.</td>
        <td>.</td>
        <td>.</td>
        <td>.</td>
        <td>2</td>
        <td>.</td>
        <td>3</td>
        <td>.</td>
        <td>.</td>
        <td>.</td>
        <td>4</td>
        <td>.</td>
      </tr>
      </tbody>
    </table>
    <h2 id="stops">Stops</h2>
    <p>This is another mystery, how do stops even work?</p>
    <p>
      Consider the following. Maybe after the first 4 beats, it suddenly goes
      off-beat by 1/2.<br/>
      You could continue mapping that way, but for illustration, we'll re-sync
      it.
    </p>

    <table class="table text-center">
      <tbody>
      <tr>
        <td>Rhythms</td>
        <td>o</td>
        <td></td>
        <td>o</td>
        <td></td>
        <td>o</td>
        <td></td>
        <td>o</td>
        <td></td>
        <td></td>
        <td>o</td>
        <td></td>
        <td>o</td>
        <td></td>
        <td>o</td>
        <td></td>
        <td>o</td>
      </tr>
      <tr>
        <td>150 BPM</td>
        <td>1</td>
        <td>.</td>
        <td>2</td>
        <td>.</td>
        <td>3</td>
        <td>.</td>
        <td>4</td>
        <td>.</td>
        <td>1</td>
        <td>.</td>
        <td>2</td>
        <td>.</td>
        <td>3</td>
        <td>.</td>
        <td>4</td>
        <td>.</td>
      </tr>
      </tbody>
    </table>

    <p>
      You could add a single BPM on the 2nd measure to sync it or add a
      <b>Stop</b>.
    </p>

    <p>
      The versatility of <code>STOP</code> is that it's defined by seconds.
      Usually, if the audio de-syncs, it's not snapped.
    </p>

    <table class="table text-center">
      <tbody>
      <tr>
        <td>Rhythms</td>
        <td>o</td>
        <td></td>
        <td>o</td>
        <td></td>
        <td>o</td>
        <td></td>
        <td>o</td>
        <td></td>
        <td></td>
        <td>o</td>
        <td></td>
        <td>o</td>
        <td></td>
        <td>o</td>
        <td></td>
        <td>o</td>
      </tr>
      <tr>
        <td>150 BPM</td>
        <td>1</td>
        <td>.</td>
        <td>2</td>
        <td>.</td>
        <td>3</td>
        <td>.</td>
        <td>4</td>
        <td>.</td>
        <td>.</td>
        <td>1</td>
        <td>.</td>
        <td>2</td>
        <td>.</td>
        <td>3</td>
        <td>.</td>
        <td>4</td>
      </tr>

      <tr>
        <td>Stops</td>
        <td>.</td>
        <td>.</td>
        <td>.</td>
        <td>.</td>
        <td>.</td>
        <td>.</td>
        <td>.</td>
        <td>.</td>
        <td>X</td>
        <td>.</td>
        <td>.</td>
        <td>.</td>
        <td>.</td>
        <td>.</td>
        <td>.</td>
        <td>.</td>
      </tr>
      </tbody>
    </table>

    <p>In this case, the stop is 200ms long, exactly 1/2 of a 150 BPM Beat.</p>
    <p>
      In <code>.sm</code>, you'll see it as <code>#STOPS:4=0.200</code>. Note
      that it's in seconds.
    </p>

    <hr/>
    <h2 id="format-jumbling">Quick Head Summary</h2>
    <div class="row">
      <div class="col-md-4">
        <div class="card">
          <div class="card-header">Example <code>.sm</code></div>
          <div class="card-text font-monospace p-3">
            <p>
              #OFFSET:-0.046;<br/>
              #BPMS:0.0=125.5,<br/>
              4.0=150.0;<br/>
              #STOPS:4.25=0.120;<br/>
              #NOTES:<br/>
              // ... <br/>
              dance-single:<br/>
              aaaa:<br/>
              Challenge:<br/>
              16:<br/>
              1,1,1,1,1:<br/>
              1002<br/>
              0000<br/>
              0000<br/>
              0000<br/>
              1003<br/>
              0000<br/>
              0000<br/>
              0000<br/>
              ,<br/>
              1211<br/>
              ...
            </p>
          </div>
        </div>
      </div>
      <div class="col-md-8">
        <div class="card">
          <div class="card-header">Translation</div>
          <div class="card-body">
            <div class="card-text">
              <p>
                <code>#OFFSET:-0.046;</code> means the map starts 46ms earlier
                than the song
              </p>
              <p>
                <code>#BPMS:0.0=125.5,</code> means 125.5 BPM on
                <code>#OFFSET</code>
              </p>
              <p>
                <code>4.0=150.0;</code> means 4 beats after 125.5 BPM, we have
                150.0 BPM.
              </p>
              <p>
                <code>#STOPS:0.25=0.120;</code> means 0.25 beats after 150.0
                BPM, we stop the measure for 120ms
              </p>
              <p><code>// ...</code> this is a comment</p>
              <p>
                <code>dance-single:</code> is the chart type, it basically says
                4 key
              </p>
              <p><code>aaaa:</code> is the description</p>
              <p><code>Challenge:</code> is the chart difficulty name</p>
              <p><code>16:</code> is the chart difficulty value</p>
              <p><code>1,1,1,1,1:</code> is the groove radar values</p>
              <p><code>1002 ... 0000 </code> denotes the first measure</p>
              <p>
                <code>1211 ...</code> is the next measure. Each Measure is
                separated by a comma.
              </p>
              <p>
                As mentioned, more details in the
                <a
                    class="text-decoration-none"
                    href="https://github.com/stepmania/stepmania/wiki/sm"
                >GitHub</a
                >
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import {defineComponent} from "vue";

export default defineComponent({
  name: "Blog001View",
  mounted() {
    return this.$emit("title", "Hey!");
  },
});
</script>
