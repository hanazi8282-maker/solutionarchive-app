# v71fd-f 임베딩: py embed.py <모델> <입력 jsonl(줄마다 문자열)> <출력 .f32> — 정규화한 float32 원시 배열, 줄 순서 그대로.
# 메모리가 빠듯해 스레드 2·배치 32. 입력·출력은 sa-private 에만 둔다(리포에는 코드만).
import sys, json, numpy as np
from fastembed import TextEmbedding
model, src, dst = sys.argv[1:4]
txt = [json.loads(l) for l in open(src, encoding='utf-8') if l.strip()]
m = TextEmbedding(model, threads=2)
with open(dst, 'wb') as f:
    for i in range(0, len(txt), 512):
        v = np.array(list(m.embed(txt[i:i + 512], batch_size=32)), dtype=np.float32)
        v /= np.linalg.norm(v, axis=1, keepdims=True) + 1e-9
        f.write(v.tobytes())
        print(i + len(v), len(txt), flush=True)
