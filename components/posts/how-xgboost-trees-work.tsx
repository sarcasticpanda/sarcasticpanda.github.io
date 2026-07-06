import { BoostingResidualFigure, LossCurveFigure } from './figures';

export function HowXgboostTreesWork() {
  return (
    <>
      <p>
        The first time I used XGBoost it felt like cheating. Import, <code>fit</code>,{' '}
        <code>predict</code>, and suddenly I&apos;m near the top of the leaderboard. But &quot;it just
        works&quot; is a dangerous place to stop, because the day the model does something weird —
        overfits, ignores a feature you know matters, refuses to improve — you need a mental model of
        what those trees are actually doing. So this is the explanation I wish someone had handed me:
        how gradient-boosted trees work, built up from residuals, with no hand-waving.
      </p>

      <h2>Start with one dumb prediction</h2>
      <p>
        Forget trees for a second. Say you&apos;re predicting house prices. The simplest model in the
        world predicts the <em>same number</em> for every house — the mean of the training targets.
        It&apos;s wrong for almost everyone, but it&apos;s a starting point. Boosting&apos;s whole
        philosophy is: <strong>start with a weak guess, then add small corrections, one at a time.</strong>
      </p>
      <p>
        Each correction is a decision tree. But here&apos;s the twist that trips people up — after the
        first guess, the trees are <em>not</em> trained to predict the price. They&apos;re trained to
        predict the <strong>residuals</strong>: how far off we currently are.
      </p>

      <h2>Trees that chase the errors</h2>
      <p>
        Suppose our constant guess was ₹50L and a particular house actually sold for ₹65L. The
        residual is +₹15L — we under-predicted. The next tree&apos;s job is to look at that house&apos;s
        features and learn &quot;houses like this one need a nudge upward.&quot; We add a fraction of
        that nudge (scaled by the learning rate), recompute everyone&apos;s residuals, and grow another
        tree on the <em>new</em> residuals. Repeat a few hundred times. Each tree is shallow and weak;
        the ensemble is strong.
      </p>
      <p>
        In real gradient boosting we don&apos;t literally use raw residuals — we use the{' '}
        <strong>gradient of the loss function</strong>. For squared error the gradient happens to be
        the residual, which is why the residual story is a perfectly good intuition. For other losses
        (log-loss for classification, for instance) the &quot;error we chase&quot; is just a different
        derivative. Same machine, different fuel.
      </p>

      <BoostingResidualFigure />

      <h2>What makes XGBoost different from plain boosting</h2>
      <p>
        Classic gradient boosting fits each tree to the gradient and calls it a day. XGBoost adds two
        things that matter enormously in practice: it uses the <strong>second derivative</strong> (the
        Hessian), and it bakes <strong>regularization directly into how splits are chosen.</strong>{' '}
        That second point is the real secret. Most explanations skip it, so let&apos;s not.
      </p>
      <p>
        For every candidate leaf, XGBoost computes a <strong>similarity (or quality) score</strong>{' '}
        from the gradients and Hessians of the rows that land in it:
      </p>
      <pre><code>{`similarity = (sum of gradients)^2 / (sum of Hessians + lambda)`}</code></pre>
      <p>
        Here <code>lambda</code> is the L2 regularization term. Rows whose errors point the same
        direction pile up a big numerator and a high score; a leaf full of contradictory rows scores
        low. And <code>lambda</code> quietly shrinks every score toward zero, so noisy little leaves
        get discouraged.
      </p>

      <h2>Should I split this node? The gain calculation</h2>
      <p>
        When XGBoost considers splitting a node into a left and right child, it asks a single
        question: does splitting <em>increase total similarity enough to be worth it?</em> That&apos;s
        the <strong>gain</strong>:
      </p>
      <pre><code>{`gain = similarity(left) + similarity(right) - similarity(parent) - gamma`}</code></pre>
      <p>
        <code>gamma</code> is the minimum gain you demand before you&apos;re allowed to make a split —
        the &quot;complexity tax.&quot; If the two children together aren&apos;t meaningfully purer than
        the parent, the gain is small, it doesn&apos;t clear <code>gamma</code>, and XGBoost refuses to
        split. This is <strong>pruning built into the growth rule itself</strong>, not bolted on
        afterward. When you tune <code>gamma</code>, <code>lambda</code>, and <code>max_depth</code>,
        you&apos;re literally moving the goalposts on this one inequality.
      </p>

      <h2>The learning rate is a humility knob</h2>
      <p>
        Once a tree is grown, XGBoost doesn&apos;t apply its full correction. It multiplies the output
        by a small <strong>learning rate</strong> (<code>eta</code>, often 0.01–0.1). Each tree only
        gets to nudge the prediction a little. It feels wasteful — why not take the whole step? —
        but small steps with many trees generalize far better than big steps with few. It&apos;s the
        difference between edging toward the answer and lunging past it. The trade-off is obvious:
        lower <code>eta</code> means you need more <code>n_estimators</code>, which is exactly where{' '}
        <strong>early stopping</strong> earns its keep.
      </p>

      <pre><code>{`import xgboost as xgb

model = xgb.XGBRegressor(
    n_estimators=3000,      # a high ceiling...
    learning_rate=0.03,     # ...because each step is small
    max_depth=5,            # weak learners, on purpose
    reg_lambda=1.0,         # L2 -> the similarity denominator
    gamma=0.1,              # min gain to split (pruning tax)
    subsample=0.8,          # row sampling per tree
    colsample_bytree=0.8,   # feature sampling per tree
)
model.fit(
    X_train, y_train,
    eval_set=[(X_val, y_val)],
    early_stopping_rounds=100,   # stop when val loss stalls
)`}</code></pre>

      <LossCurveFigure />

      <h2>Why the trees stay shallow</h2>
      <p>
        People coming from random forests expect deep trees. Boosting wants the opposite. Each tree is
        a <em>weak learner</em> — depth 3 to 6 is typical — because the ensemble&apos;s power comes from
        <strong> stacking many small corrections</strong>, not from any single tree being clever. A
        deep tree would fit the current residuals almost perfectly, leave nothing for the next tree to
        do, and memorize noise in the process. Shallow trees + a low learning rate + regularization is
        the trinity that keeps the whole thing from overfitting.
      </p>

      <h2>The mental model I actually carry around</h2>
      <ul>
        <li>Prediction = a constant guess + a long sum of small tree corrections.</li>
        <li>Each tree is trained on the <strong>gradient</strong> of the loss (residuals, for MSE).</li>
        <li>Splits are chosen by <strong>gain</strong>; <code>gamma</code> and <code>lambda</code> decide when a split isn&apos;t worth it.</li>
        <li>The <strong>learning rate</strong> keeps every correction humble; early stopping picks the tree count for you.</li>
      </ul>
      <p>
        Once I could see the residuals flowing from one tree to the next, tuning stopped feeling like
        superstition. A model that won&apos;t improve? Probably starved of gain — loosen{' '}
        <code>gamma</code> or add depth. A model that&apos;s memorizing the training set? Tighten the
        same knobs and drop the learning rate. The hyperparameters aren&apos;t magic numbers; they&apos;re
        just terms in an inequality the algorithm checks a few million times.
      </p>

      <blockquote>
        XGBoost isn&apos;t a black box. It&apos;s a very fast machine for asking &quot;is this split
        worth it?&quot; over and over — and the knobs you tune are just its definition of
        &quot;worth it.&quot;
      </blockquote>
    </>
  );
}
