import { TreeGrowthFigure } from './figures';

export function XgboostVsLightgbm() {
  return (
    <>
      <p>
        Every time I start a tabular ML problem, the same fork in the road shows up: reach for{' '}
        <strong>XGBoost</strong> or <strong>LightGBM</strong>? Both are gradient-boosted decision
        tree libraries, both routinely top Kaggle leaderboards, and both will happily give you a
        strong baseline in ten lines of code. But they build their trees in fundamentally different
        ways, and that one difference drives almost every practical trade-off between them.
      </p>

      <h2>The one idea that separates them</h2>
      <p>
        Gradient boosting builds an ensemble of trees where each new tree corrects the errors of the
        ones before it. The question is <em>how</em> each tree grows.
      </p>
      <ul>
        <li>
          <strong>XGBoost grows level-wise (depth-wise).</strong> It expands every node on a level
          before moving deeper, producing balanced, symmetric trees. Growth is controlled mostly by{' '}
          <code>max_depth</code>.
        </li>
        <li>
          <strong>LightGBM grows leaf-wise (best-first).</strong> It splits the single leaf that
          reduces the loss the most, wherever it is in the tree. Trees come out deep and lopsided,
          and growth is controlled mostly by <code>num_leaves</code>.
        </li>
      </ul>
      <p>
        Leaf-wise growth usually reaches a lower loss with fewer splits — which is a big part of why
        LightGBM is faster. It is also exactly why LightGBM overfits small datasets if you let{' '}
        <code>num_leaves</code> run wild. A useful sanity rule: keep{' '}
        <code>num_leaves</code> comfortably below <code>2^(max_depth)</code>.
      </p>

      <TreeGrowthFigure />

      <h2>Why LightGBM is usually the faster one</h2>
      <p>Two engineering tricks do most of the work:</p>
      <ul>
        <li>
          <strong>Histogram binning.</strong> Instead of evaluating every possible split point,
          LightGBM buckets continuous features into discrete bins (255 by default) and searches over
          bins. XGBoost also supports a histogram method (<code>tree_method=&quot;hist&quot;</code>),
          which closed a lot of the original gap — but LightGBM was built around it from day one.
        </li>
        <li>
          <strong>GOSS &amp; EFB.</strong> Gradient-based One-Side Sampling keeps the
          high-gradient (hard) rows and subsamples the easy ones; Exclusive Feature Bundling packs
          sparse, mutually-exclusive features together. On wide, sparse data this is a real speed and
          memory win.
        </li>
      </ul>

      <h2>Categorical features</h2>
      <p>
        This is the difference I feel most in day-to-day work. LightGBM handles categorical columns
        natively — you just pass <code>categorical_feature</code> and it does an optimized
        partitioning instead of forcing you into one-hot columns. With XGBoost I usually still reach
        for explicit encoding (target/ordinal) unless I opt into its newer experimental categorical
        support. Fewer one-hot columns means less memory and often a cleaner model.
      </p>

      <pre><code>{`# LightGBM: categoricals handled natively
import lightgbm as lgb

model = lgb.LGBMClassifier(
    num_leaves=31,          # the real capacity knob
    learning_rate=0.05,
    n_estimators=2000,
    subsample=0.8,
    colsample_bytree=0.8,
)
model.fit(
    X_train, y_train,
    categorical_feature=cat_cols,
    eval_set=[(X_val, y_val)],
    callbacks=[lgb.early_stopping(100)],
)`}</code></pre>

      <h2>A side-by-side I actually keep in my head</h2>
      <table>
        <thead>
          <tr>
            <th>Dimension</th>
            <th>XGBoost</th>
            <th>LightGBM</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Tree growth</td>
            <td>Level-wise (balanced)</td>
            <td>Leaf-wise (best-first)</td>
          </tr>
          <tr>
            <td>Main capacity knob</td>
            <td><code>max_depth</code></td>
            <td><code>num_leaves</code></td>
          </tr>
          <tr>
            <td>Speed on large data</td>
            <td>Fast (hist)</td>
            <td>Usually faster</td>
          </tr>
          <tr>
            <td>Categoricals</td>
            <td>Encode yourself</td>
            <td>Native</td>
          </tr>
          <tr>
            <td>Small-data overfitting</td>
            <td>More forgiving</td>
            <td>Needs careful tuning</td>
          </tr>
          <tr>
            <td>Reputation</td>
            <td>Rock-solid default</td>
            <td>Speed &amp; scale</td>
          </tr>
        </tbody>
      </table>

      <h2>How I actually choose</h2>
      <p>My decision rule after building a fair number of these models:</p>
      <ul>
        <li>
          <strong>Reach for LightGBM</strong> when the dataset is large, has many categorical
          features, or when training-loop speed matters (lots of CV folds, big hyperparameter
          searches). On the demand-forecasting project I built, LightGBM + Optuna with strict
          time-series CV was the combination that let me iterate fast enough to actually tune it —
          it landed at 89.4% accuracy.
        </li>
        <li>
          <strong>Reach for XGBoost</strong> when the dataset is smaller, when I want a
          hard-to-beat, well-understood baseline, or when I need the maturity of its ecosystem and
          documentation. Its level-wise trees are simply more forgiving when you haven&apos;t tuned
          yet.
        </li>
      </ul>
      <p>
        Honestly? On a new problem I train both with sensible defaults and early stopping, look at
        the validation curves, and let the data settle the argument. They are close enough that the{' '}
        <em>real</em> wins come from feature engineering and honest cross-validation — not from the
        logo on the library.
      </p>

      <blockquote>
        The booster rarely loses you the competition. Leakage in your validation split does.
      </blockquote>
    </>
  );
}
