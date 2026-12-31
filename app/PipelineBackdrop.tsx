/**
 * Page-wide decorative background: an ML pipeline written as code, running
 * from the top of the page to the bottom (ingest → preprocess → split → train
 * → validate → uncertainty → deploy). Static and pointer-transparent, so it
 * costs nothing while scrolling — the page scroll itself moves it.
 */

import { highlight } from "./HeroBackdrop";

type Stage = { step: string; name: string; top: string; side: "left" | "right"; code: string; extra?: string };

const STAGES: Stage[] = [
  {
    step: "01",
    extra: `# schema check\nassert df["N60"].notna().all()\nlabels = df["liquefied"].astype(int)\nprint(labels.value_counts())`,
    name: "Data ingestion",
    top: "5%",
    side: "right",
    code: `df = pd.read_csv("spt_records.csv")
images = ImageFolder("dermoscopy/")
print(df.shape, len(images))
df.describe()`,
  },
  {
    step: "02",
    extra: `# image pipeline\nimg = cv2.imread(path)\nimg = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)\nimg = clahe.apply(img)\nimg = img / 255.0`,
    name: "Preprocess",
    top: "18%",
    side: "left",
    code: `X = df.drop(columns=["liquefied"])
X = X.fillna(X.median())
scaler = StandardScaler().fit(X_train)
X_train = scaler.transform(X_train)
tfm = T.Compose([
    T.Resize(224),
    T.RandomHorizontalFlip(),
    T.ToTensor(),
])`,
  },
  {
    step: "03",
    extra: `X_tr, X_va, y_tr, y_va = train_test_split(\n    X, y, test_size=0.2, stratify=y,\n    random_state=42)`,
    name: "Group-disjoint split",
    top: "31%",
    side: "right",
    code: `gkf = GroupKFold(n_splits=5)
for tr, va in gkf.split(X, y, groups):
    # no source leakage across folds
    assert set(groups[tr]).isdisjoint(groups[va])`,
  },
  {
    step: "04",
    extra: `params = {"max_depth": 4, "eta": 0.05,\n  "monotone_constraints": "(1,-1,1)"}\nbooster = xgb.train(params, dtrain, 500)`,
    name: "Train",
    top: "44%",
    side: "left",
    code: `for epoch in range(epochs):
    for x, y in loader:
        loss = criterion(model(x), y)
        optimizer.zero_grad()
        loss.backward()
        optimizer.step()
    scheduler.step()`,
  },
  {
    step: "05",
    extra: `cm = confusion_matrix(y_val, preds)\nf1 = f1_score(y_val, preds, average="macro")\nwandb.log({"val/f1": f1, "val/auc": auc})`,
    name: "Validate",
    top: "57%",
    side: "right",
    code: `model.eval()
with torch.no_grad():
    probs = torch.softmax(model(x_val), dim=1)
auc = roc_auc_score(y_val, probs[:, 1])
ece = calibration_error(probs, y_val)
print(f"AUC={auc:.3f} ECE={ece:.3f}")`,
  },
  {
    step: "06",
    extra: `lower, upper = pred - q_hat, pred + q_hat\ncoverage = ((y >= lower) & (y <= upper)).mean()\nprint(f"coverage={coverage:.2%}")`,
    name: "Uncertainty",
    top: "70%",
    side: "left",
    code: `# conformal prediction sets
scores = 1 - probs[range(n), y_cal]
q_hat = torch.quantile(scores, 0.9)
pred_set = probs >= 1 - q_hat`,
  },
  {
    step: "07",
    extra: `docker build -t liquefaction-api .\ndocker run -p 8000:8000 liquefaction-api\ncurl -X POST localhost:8000/predict`,
    name: "Deploy",
    top: "83%",
    side: "right",
    code: `torch.onnx.export(model, dummy, "model.onnx")
app = FastAPI()

@app.post("/predict")
def predict(req):
    return {"label": session.run(None, req)}`,
  },
];

export default function PipelineBackdrop() {
  return (
    <div aria-hidden="true" className="pipeline-backdrop pointer-events-none absolute inset-0 -z-10 select-none overflow-hidden">
      {/* pipeline spine */}
      <div className="absolute bottom-[3%] left-6 top-[4%] hidden w-px bg-linear-to-b from-cyan-400/0 via-cyan-400/40 to-indigo-400/0 lg:block" />

      {STAGES.map((stage) => {
        const other = stage.side === "left" ? "right-8" : "left-12";
        return (
          <div key={stage.step} className="absolute inset-x-0 hidden lg:block" style={{ top: stage.top }}>
            <div className="absolute left-6 top-1 -translate-x-1/2">
              <span className="block h-3 w-3 rounded-full border border-cyan-300/60 bg-canvas shadow-[0_0_12px_rgba(34,211,238,0.45)]" />
            </div>

            <div className={`absolute w-[30rem] ${stage.side === "left" ? "left-12" : "right-8"}`}>
              <p className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-700/60 dark:text-cyan-300/45">
                {stage.step} · {stage.name}
              </p>
              <div className="font-mono text-[12px] leading-6 whitespace-pre text-slate-700 dark:text-slate-300 pipeline-code">
                {stage.code.split("\n").map((line, i) => highlight(line, i))}
              </div>
            </div>

            {stage.extra && (
              <div className={`absolute top-[26rem] w-[30rem] font-mono text-[12px] leading-6 whitespace-pre text-slate-700 dark:text-slate-300 pipeline-code ${other}`}>
                {stage.extra.split("\n").map((line, i) => highlight(line, i))}
              </div>
            )}
          </div>
        );
      })}

      <p className="absolute bottom-[2.5%] left-12 hidden font-mono text-[11px] uppercase tracking-[0.22em] text-emerald-700/50 dark:text-emerald-300/40 lg:block">
        ✓ pipeline complete
      </p>
    </div>
  );
}
