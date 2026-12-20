"""Run with the wearable repo on PYTHONPATH and its dependencies installed."""
import json
from pathlib import Path
from predictor import train, target_matcher, parts, ACTIONS

vec, model = train()
labels = list(model.classes_)
model_data = {
    "names": labels, "parts": list(map(parts, labels)),
    "terms": target_matcher()[1], "actions": ACTIONS,
    "vocab": {key:int(val) for key,val in vec.vocabulary_.items()},
    "idf": vec.idf_.tolist(), "bias": model.intercept_.tolist(),
    "weights": model.coef_.round(7).tolist(),
}
Path("public/wearable.json").write_text(json.dumps(model_data, separators=(",", ":")))
