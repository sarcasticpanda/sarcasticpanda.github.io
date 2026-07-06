import { DetectionPipelineFigure, RiskStateFigure } from './figures';

export function BuildingRakshak() {
  return (
    <>
      <p>
        <strong>Rakshak</strong> started with a grim observation: most stampede tragedies aren&apos;t
        caused by panic out of nowhere. The crowd gets denser, movement gets more constrained, and
        the warning signs are physically present in the scene for minutes before anything goes wrong
        — nobody is watching the right signal. I wanted to build the thing that watches that signal
        in real time and raises its hand <em>before</em> the crush.
      </p>
      <p>
        The naive framing is &ldquo;count people in a video.&rdquo; That&apos;s the easy 20%. The
        hard, interesting 80% is turning a pile of bounding boxes into a trustworthy{' '}
        <code>NORMAL / WARNING / CRITICAL</code> decision that a human operator would actually
        believe.
      </p>

      <h2>The pipeline, end to end</h2>
      <p>Rakshak is four stages chained together, each feeding the next:</p>
      <ul>
        <li><strong>Detect</strong> — find every person in the frame.</li>
        <li><strong>Track</strong> — give each person a stable identity across frames.</li>
        <li><strong>Score</strong> — turn positions and motion into a risk number.</li>
        <li><strong>Forecast</strong> — project that risk 30 minutes ahead.</li>
      </ul>

      <DetectionPipelineFigure />

      <h2>1. Detection: YOLOv8 + a preprocessing trick</h2>
      <p>
        Detection runs on <strong>YOLOv8</strong>. In a packed frame you&apos;re dealing with 200 to
        500+ people, heavy occlusion, and wildly uneven lighting — half the plaza in harsh sun, half
        in shadow. Raw frames tank recall in the dark regions.
      </p>
      <p>
        The fix that mattered most was <strong>CLAHE</strong> (Contrast Limited Adaptive Histogram
        Equalization) as a preprocessing step. It equalizes contrast locally rather than globally, so
        shadowed clusters get pulled out without blowing out the bright areas. Recall on the hard
        regions jumped noticeably once CLAHE was in the loop.
      </p>

      <h2>2. Tracking: ByteTrack / BoT-SORT across cameras</h2>
      <p>
        Detection alone is memoryless — it can&apos;t tell you a crowd is <em>compressing</em>,
        because it has no notion of the same person over time. So every detection is handed to a
        tracker (<strong>ByteTrack</strong> and <strong>BoT-SORT</strong>) that assigns persistent
        IDs. ByteTrack&apos;s trick of also associating <em>low</em>-confidence boxes is perfect
        here: in a dense crowd, a half-occluded person is still a person, and throwing those boxes
        away is how you lose track of exactly the region that&apos;s getting dangerous.
      </p>
      <p>
        With stable IDs across multiple cameras, I can finally compute the things that actually
        predict danger: per-person velocity, how much personal space each person has, and how that
        space is shrinking.
      </p>

      <h2>3. The risk engine: 7+ metrics into one state</h2>
      <p>
        This is the heart of the system, and the part that isn&apos;t &ldquo;just call a model.&rdquo;
        The risk engine fuses several physical signals, including:
      </p>
      <ul>
        <li><strong>Density</strong> — people per square metre in each grid cell (a heatmap).</li>
        <li><strong>Compression</strong> — how fast local density is rising.</li>
        <li><strong>Velocity variance</strong> — when some people surge while others stall, pressure builds.</li>
        <li><strong>Direction entropy</strong> — chaotic, conflicting flow is far more dangerous than everyone moving the same way.</li>
      </ul>
      <p>
        Each metric is normalized and combined into a single score, which is thresholded into{' '}
        <code>NORMAL</code>, <code>WARNING</code>, or <code>CRITICAL</code>. Crucially, high density
        on its own is <em>not</em> automatically critical — a packed but smoothly flowing corridor is
        fine. It&apos;s density <em>plus</em> rising compression <em>plus</em> conflicting flow that
        trips the alarm. That combination is what keeps false positives from crying wolf.
      </p>
      <p>
        State changes are pushed to operators over a <strong>WebSocket</strong> so the dashboard
        updates the instant a zone escalates — no polling lag between the scene and the alert.
      </p>

      <h2>4. Forecasting: seeing 30 minutes ahead</h2>
      <p>
        A warning at the moment of danger is already late. Rakshak keeps a rolling history of each
        zone&apos;s metrics and looks for the temporal-spatial <em>patterns</em> that precede a
        crush, comparing the live trend against historical baselines and flagging{' '}
        <strong>z-score anomalies</strong> — a zone drifting several standard deviations off its
        normal rhythm. That gives roughly a 30-minute runway to redirect flow or open exits while
        it&apos;s still cheap to act.
      </p>

      <RiskStateFigure />

      <h2>What I&apos;d tell my past self</h2>
      <ul>
        <li>
          <strong>The model is the smallest part.</strong> Detection was a weekend; the risk logic
          and validating its thresholds against real crowd footage was most of the project.
        </li>
        <li>
          <strong>False alarms are the actual enemy.</strong> An operator who gets three bogus
          CRITICALs stops trusting the fourth. Tuning for precision on the alarm was worth more than
          another point of detection recall.
        </li>
        <li>
          <strong>Physics beats vibes.</strong> Grounding the score in measurable quantities —
          density, compression, entropy — made it explainable, and an explainable alert is one a
          human will act on.
        </li>
      </ul>

      <p>
        The stack, if you want the receipt: Python, YOLOv8, ByteTrack/BoT-SORT, OpenCV, FastAPI,
        MongoDB, and WebSockets tying the live alerts to the dashboard.
      </p>
    </>
  );
}
