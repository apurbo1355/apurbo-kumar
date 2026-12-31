/**
 * Decorative hero background: columns of ML code scrolling slowly upward.
 * Each column is rendered twice and moved with a CSS transform (translateY),
 * which runs on the compositor — no JS loop, no repaint while scrolling.
 */

import type { ReactNode } from "react";

const TRAIN = `import torch
import torch.nn as nn
from torch.utils.data import DataLoader

class ConvNet(nn.Module):
    def __init__(self, num_classes=10):
        super().__init__()
        self.features = nn.Sequential(
            nn.Conv2d(3, 64, kernel_size=3, padding=1),
            nn.BatchNorm2d(64),
            nn.ReLU(inplace=True),
            nn.MaxPool2d(2),
            nn.Conv2d(64, 128, kernel_size=3, padding=1),
            nn.ReLU(inplace=True),
        )
        self.head = nn.Linear(128 * 8 * 8, num_classes)

    def forward(self, x):
        x = self.features(x)
        return self.head(x.flatten(1))

model = ConvNet().to(device)
optimizer = torch.optim.AdamW(model.parameters(), lr=3e-4)
criterion = nn.CrossEntropyLoss()

for epoch in range(epochs):
    model.train()
    for x, y in train_loader:
        x, y = x.to(device), y.to(device)
        optimizer.zero_grad()
        loss = criterion(model(x), y)
        loss.backward()
        optimizer.step()
    # validate every epoch
    acc = evaluate(model, val_loader)
    print(f"epoch {epoch}: loss={loss:.4f} acc={acc:.3f}")`;

const ATTENTION = `def attention(q, k, v, mask=None):
    d_k = q.size(-1)
    scores = q @ k.transpose(-2, -1) / math.sqrt(d_k)
    if mask is not None:
        scores = scores.masked_fill(mask == 0, -1e9)
    weights = torch.softmax(scores, dim=-1)
    return weights @ v

class TransformerBlock(nn.Module):
    def __init__(self, dim, heads):
        super().__init__()
        self.attn = nn.MultiheadAttention(dim, heads)
        self.norm1 = nn.LayerNorm(dim)
        self.mlp = nn.Sequential(
            nn.Linear(dim, 4 * dim),
            nn.GELU(),
            nn.Linear(4 * dim, dim),
        )
        self.norm2 = nn.LayerNorm(dim)

    def forward(self, x):
        x = x + self.attn(*[self.norm1(x)] * 3)[0]
        return x + self.mlp(self.norm2(x))

# conformal prediction interval
scores = abs(y_cal - model.predict(X_cal))
q_hat = np.quantile(scores, 1 - alpha)
lower = model.predict(X_test) - q_hat
upper = model.predict(X_test) + q_hat`;

const BOOST = `import numpy as np
import xgboost as xgb
from sklearn.model_selection import GroupKFold

# monotonic constraints from physics
params = {
    "max_depth": 4,
    "eta": 0.05,
    "objective": "binary:logistic",
    "monotone_constraints": "(1,-1,1,0)",
}

cv = GroupKFold(n_splits=5)
for fold, (tr, te) in enumerate(cv.split(X, y, groups)):
    dtrain = xgb.DMatrix(X[tr], label=y[tr])
    dtest = xgb.DMatrix(X[te], label=y[te])
    booster = xgb.train(params, dtrain, 500)
    p = booster.predict(dtest)
    auc = roc_auc_score(y[te], p)
    print(f"fold {fold}: AUC={auc:.3f}")

# policy gradient update
log_probs = dist.log_prob(actions)
returns = discount(rewards, gamma=0.99)
loss = -(log_probs * returns).mean()
loss.backward()`;

const KEYWORDS = new Set([
  "import", "from", "as", "class", "def", "return", "for", "in", "if", "is", "not", "None", "self", "super", "print", "enumerate", "abs",
]);

/** Tiny highlighter: keywords, strings, numbers and comments. */
export function highlight(line: string, key: number): ReactNode {
  const comment = line.indexOf("#");
  const code = comment >= 0 ? line.slice(0, comment) : line;
  const parts = code.split(/("[^"]*"|f"[^"]*"|\b\d+(?:\.\d+)?(?:e-?\d+)?\b|\b[A-Za-z_]+\b)/g);
  return (
    <div key={key}>
      {parts.map((p, i) => {
        if (!p) return null;
        if (p.startsWith('"') || p.startsWith('f"')) return <span key={i} className="text-emerald-700 dark:text-emerald-300">{p}</span>;
        if (/^\d/.test(p)) return <span key={i} className="text-amber-700 dark:text-amber-200">{p}</span>;
        if (KEYWORDS.has(p)) return <span key={i} className="text-violet-700 dark:text-violet-300">{p}</span>;
        if (/^(nn|torch|np|xgb|math)$/.test(p)) return <span key={i} className="text-cyan-700 dark:text-cyan-300">{p}</span>;
        return <span key={i}>{p}</span>;
      })}
      {comment >= 0 && <span className="text-slate-500">{line.slice(comment)}</span>}
      {line.length === 0 && " "}
    </div>
  );
}

const COLUMNS = [
  { source: TRAIN, className: "left-[2%] w-[34rem]", duration: "70s" },
  { source: ATTENTION, className: "left-[36%] hidden w-[32rem] md:block", duration: "85s" },
  { source: BOOST, className: "right-[2%] hidden w-[30rem] lg:block", duration: "60s" },
];

export default function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="hero-backdrop pointer-events-none absolute inset-0 z-0 select-none overflow-hidden">
      <div className="hero-grid absolute inset-0" />
      <div className="hero-code-fade absolute inset-0">
        {COLUMNS.map((col, ci) => {
          const lines = col.source.split("\n").map((l, i) => highlight(l, i));
          return (
            <div key={ci} className={`absolute inset-y-0 overflow-hidden ${col.className}`}>
              <div className="code-stream font-mono text-[12px] leading-6 whitespace-pre text-slate-700 dark:text-slate-300" style={{ animationDuration: col.duration }}>
                <div className="pb-6">{lines}</div>
                <div className="pb-6">{lines}</div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="absolute -left-40 top-0 h-[28rem] w-[28rem] rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="absolute -right-32 bottom-0 h-[30rem] w-[30rem] rounded-full bg-indigo-500/10 blur-3xl" />
    </div>
  );
}
