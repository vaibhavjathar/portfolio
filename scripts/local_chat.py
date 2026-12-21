"""One offline MLX generation. No listener, chat logs or cloud calls."""
import json
import sys
from mlx_lm import load, generate
from mlx_lm.sample_utils import make_sampler

model, tokenizer = load("mlx-community/Qwen3-4B-Instruct-2507-4bit")
messages = json.load(sys.stdin)
prompt = tokenizer.apply_chat_template(messages, add_generation_prompt=True, tokenize=False)
answer = generate(model, tokenizer, prompt=prompt, max_tokens=200,
                  sampler=make_sampler(temp=0.12, top_p=0.9), verbose=False)
print(answer.strip())
