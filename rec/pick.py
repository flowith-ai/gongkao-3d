# 每句从几版里挑一版：先听写核对字，再看语速；同时得出字幕每段的起点。原声 → .work/vo/，慢的句子稍微提速（不变调）→ .work/vt/、.work/voice.json
# 只重挑几句：rec/pick.py a1 b2；指定用哪一版：rec/pick.py f1=0
import json,re,glob,sys,os,shutil,difflib,subprocess;import numpy as np,soundfile as sf
from mlx_audio.stt.utils import load_model
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));os.chdir(R);L=json.load(open('.work/lines.json'));CH=json.load(open('.work/chunks.json'));m=load_model('.work/asr');os.makedirs('.work/vo',exist_ok=True)
D=dict(zip('0123456789','零一二三四五六七八九'));P=re.compile(r'[，。？！：、,.?!:;\s“”"\-]')
def num(s):
    def f(x):
        n=int(x[0]);
        if len(x[0])==4:return ''.join(D[c] for c in x[0])
        o='';h,t,u=n//100,n//10%10,n%10
        if h:o+=D[str(h)]+'百'
        if t:o+=(D[str(t)] if t>1 or h else '')+'十'
        if u or n==0:o+=D[str(u)]
        return o
    return re.sub(r'\d+',f,s)
norm=lambda s:P.sub('',num(s)).upper().replace('兩','两').replace('地','的').replace('得','的')
RAW='.work/voice.raw.json';out=json.load(open(RAW)) if os.path.exists(RAW) else {}
PIN=dict((x.split('=')+[''])[:2] for x in sys.argv[1:])
for k,t in L.items():
    if PIN and k not in PIN:continue
    ref=norm(t);best=None;row=[]
    for f in sorted(glob.glob(f'.work/take/{k}-{PIN.get(k) or "?"}.wav')):
        r=m.generate(f,language='zh',word_timestamps=True);W=[(c,w['start']) for s in r.segments for w in s['words'] for c in norm(w['word'])];hyp=''.join(c for c,_ in W)
        sm=difflib.SequenceMatcher(None,ref,hyp,autojunk=False);acc=sm.ratio();a,sr=sf.read(f);d=len(a)/sr;rate=len(ref)/d
        mp={i+x:W[j+x][1] for i,j,n in sm.get_matching_blocks() for x in range(n)}
        score=acc*10-abs(rate-5.6)*.45;row.append((f[-5],round(acc,3),round(rate,2)))
        if best is None or score>best[0]:best=(score,f,d,mp,hyp,acc,a,sr)
    _,f,d,mp,hyp,acc,a,sr=best;p=[];i=0;e=np.convolve(np.abs(a),np.ones(int(.03*sr))/int(.03*sr),'same')
    for c in CH[k]:
        t0=mp.get(i) or next((mp[x] for x in range(i,i+4) if x in mp),i/len(ref)*d)
        if i:  # 靠到附近最安静的地方
            lo,hi=int(max(0,t0-.28)*sr),int(min(d,t0+.12)*sr);t0=(lo+int(np.argmin(e[lo:hi])))/sr+.03
        p.append(round(float(0 if i==0 else t0),3));i+=len(norm(c))
    shutil.copy(f,f'.work/vo/{k}.wav');out[k]={'d':round(d,3),'p':p};print(k,f[-5],'准',round(acc,3),'' if acc>.999 else f'听成「{hyp}」',row,flush=True)
json.dump(out,open(RAW,'w'),ensure_ascii=False);os.makedirs('.work/vt',exist_ok=True);fin={}
for k,v in out.items():
    r=min(1.12,max(1,5.5*v['d']/len(norm(L[k]))));subprocess.run(['ffmpeg','-v','error','-y','-i',f'.work/vo/{k}.wav','-af',f'atempo={r:.4f}',f'.work/vt/{k}.wav'],check=True);fin[k]={'d':round(v['d']/r,3),'p':[round(x/r,3) for x in v['p']]}
json.dump(fin,open('.work/voice.json','w'),ensure_ascii=False);print('总长',round(sum(v['d'] for v in out.values()),1),'→',round(sum(v['d'] for v in fin.values()),1))
