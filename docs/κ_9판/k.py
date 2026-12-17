import json,sys
from collections import Counter
r=sys.argv[1]
A=json.load(open(f'{r}_A.json')); B=json.load(open(f'{r}_B.json')); G=json.load(open('gold.json')); I=json.load(open('items.json'))
def kappa(x,y):
    n=len(x); po=sum(a==b for a,b in zip(x,y))/n
    cx,cy=Counter(x),Counter(y); pe=sum(cx[k]*cy[k] for k in set(x)|set(y))/n/n
    return round((po-pe)/(1-pe),3), round(po,3)
ks=[str(i+1) for i in range(40)]
a=[A[k] for k in ks]; b=[B[k] for k in ks]; g=[x['u1'] for x in G]
print('A~B',kappa(a,b),'A~gold',kappa(a,g),'B~gold',kappa(b,g))
h=[i for i,x in enumerate(G) if x['hard']]
print('hard A~B',kappa([a[i] for i in h],[b[i] for i in h]))
for i in range(40):
    if a[i]!=b[i] or a[i]!=g[i]: print(i+1, I[i]['name'], 'A',a[i],'B',b[i],'gold',g[i], 'HARD' if G[i]['hard'] else '')
