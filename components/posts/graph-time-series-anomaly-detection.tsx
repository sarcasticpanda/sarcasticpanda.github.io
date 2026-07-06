import { GraphNetworkFigure, DeviationScoreFigure } from './figures';

export function GraphTimeSeriesAnomalyDetection() {
  return (
    <>
      <p>
        Most anomaly detection tutorials hand you one wiggly line and a threshold. Real systems are
        never one line. A quick-commerce dark store has hundreds of SKUs selling together; a data
        centre has thousands of machines breathing in sync; a crowd has dozens of camera zones filling
        and emptying in a choreography. The interesting failures aren&apos;t &quot;this number got
        big.&quot; They&apos;re <strong>&quot;these things stopped moving together the way they always
        do.&quot;</strong> That relational shift is exactly what a graph is built to see, and it&apos;s
        why I keep reaching for graph-based methods on multivariate time series.
      </p>

      <h2>Why a single threshold quietly fails</h2>
      <p>
        Say you monitor 50 sensors. The classic approach is 50 independent detectors — a z-score or an
        ARIMA residual per stream. It works until the day two sensors that are <em>always</em>{' '}
        correlated silently drift apart. Each one stays inside its own normal band, so every individual
        detector says &quot;fine.&quot; But the <strong>relationship</strong> broke, and that&apos;s
        often the earliest, clearest symptom of a real fault. Per-stream models are structurally blind
        to it because they never modelled the relationship in the first place.
      </p>
      <p>
        On the demand-forecasting work I did, this showed up constantly: individual SKUs looked
        plausible, but the <em>joint</em> pattern — milk up while bread flat during a festival window —
        was the actual signal. You only catch that if your model knows the two series belong together.
      </p>

      <h2>Turn the series into a graph</h2>
      <p>The move is to stop thinking &quot;streams&quot; and start thinking &quot;nodes and edges.&quot;</p>
      <ul>
        <li>
          <strong>Nodes</strong> are your entities — sensors, SKUs, machines, camera zones. Each node
          carries its own recent time-series window as its features.
        </li>
        <li>
          <strong>Edges</strong> encode which entities are related. Sometimes you know this a priori
          (these two machines share a power rail). Often you <em>learn</em> it from the data — an edge
          exists if two series have historically moved together.
        </li>
      </ul>
      <p>
        Now &quot;normal&quot; isn&apos;t a band around one line. It&apos;s the whole <em>shape</em> of
        the graph — its topology plus the values flowing across it. An anomaly is a moment where the
        current graph doesn&apos;t look like the graphs the model learned to expect.
      </p>

      <GraphNetworkFigure />

      <h2>Building the edges (when nobody hands you a topology)</h2>
      <p>The two approaches I use most:</p>
      <ul>
        <li>
          <strong>Correlation / similarity graphs.</strong> Compute pairwise correlation (or DTW
          distance for lagged relationships) over a training window and connect the strongest{' '}
          <code>k</code> neighbours per node. Simple, transparent, and a genuinely strong baseline.
        </li>
        <li>
          <strong>Learned graphs.</strong> Let the model discover the adjacency itself. Give each node
          an embedding and let it learn which other nodes it should attend to — the graph becomes a
          trainable parameter instead of a preprocessing step. This is the trick behind graph
          attention approaches like GDN (Graph Deviation Network).
        </li>
      </ul>
      <pre><code>{`import numpy as np

# k-nearest-neighbour correlation graph over a training window
# X_train: shape (timesteps, n_series)
corr = np.corrcoef(X_train.T)          # (n_series, n_series)
np.fill_diagonal(corr, 0)

k = 8
edges = []
for i in range(corr.shape[0]):
    neighbours = np.argsort(np.abs(corr[i]))[-k:]   # top-k related series
    edges += [(i, j) for j in neighbours]`}</code></pre>

      <h2>How the detector actually flags something</h2>
      <p>
        Once you have the graph, a Graph Neural Network learns to <strong>predict each node&apos;s next
        value from its neighbours.</strong> That framing is the whole game. A GNN layer lets every node
        &quot;listen&quot; to the nodes it&apos;s connected to and combine their recent behaviour to
        forecast its own next step. Because it forecasts <em>through the relationships</em>, it encodes
        what normal collective behaviour looks like.
      </p>
      <p>Detection then has a satisfying rhythm:</p>
      <ul>
        <li>At each timestep, the GNN predicts what every node <em>should</em> do next.</li>
        <li>Compare prediction to reality — the gap is a per-node <strong>deviation score</strong>.</li>
        <li>
          When one node&apos;s deviation spikes far past its own historical error, flag it. Because the
          prediction used its neighbours, a spike means &quot;this node broke the pattern its
          community expected of it&quot; — not just &quot;this number moved.&quot;
        </li>
      </ul>
      <p>
        The payoff you don&apos;t get from per-stream models: <strong>localization</strong>. The graph
        tells you not only <em>that</em> something is wrong but <em>which</em> node and, by walking its
        edges, which related nodes are implicated. In an incident review, &quot;node 34 and its three
        neighbours diverged at 02:14&quot; is worth ten dashboards of red lines.
      </p>

      <DeviationScoreFigure />

      <h2>The parts that bite you in practice</h2>
      <ul>
        <li>
          <strong>Non-stationarity.</strong> Relationships drift. A festival, a deploy, a season — the
          &quot;normal&quot; graph from March may be wrong in October. You need to retrain or use a
          rolling window, or you&apos;ll drown in false positives that are really just concept drift.
        </li>
        <li>
          <strong>Threshold-setting is still the hard part.</strong> The GNN gives you clean deviation
          scores; turning them into alerts is a business decision. I lean on a smoothed error (POT /
          peaks-over-threshold, or a simple robust z-score on the deviations) rather than a hard
          constant.
        </li>
        <li>
          <strong>Labels are scarce.</strong> You almost never have labelled anomalies, so this lives
          in unsupervised territory. Validate on the handful of known incidents you <em>do</em> have,
          and be honest that precision is hard to estimate.
        </li>
      </ul>

      <h2>When it&apos;s worth the extra machinery</h2>
      <p>
        Be honest with yourself: if you have a handful of independent streams, a good per-series model
        with solid seasonality handling will beat a fancy graph and cost you a tenth of the effort.
        Graph-based detection earns its complexity when the <strong>relationships between series carry
        the signal</strong> — dozens or hundreds of entities that move as a system, where the failures
        you care about are failures of coordination. That&apos;s when modelling the edges stops being
        elegant overkill and starts being the only thing that actually sees the problem.
      </p>

      <blockquote>
        A single time series can only tell you it changed. A graph of time series can tell you the
        relationship changed — and that&apos;s usually the alarm you actually wanted.
      </blockquote>
    </>
  );
}
