import sys,glob,json,re,os
from multiprocessing import Pool
import ocr
if __name__=='__main__':
    r,o=sys.argv[1:];fs=sorted(f for f in glob.glob(f'{r}/st/s_{o}_*.png') if '_lift' not in f and '_pad' not in f)
    with Pool(2) as p: a=p.map(ocr.check,fs+[f'{r}/ctl-{o}.png'],chunksize=1)
    c=a.pop();print(r,o,len(fs),'stills; control lines found per pass:',{k:len(c[k+'_control']) for k in('plain','lifted','lifted_light')})
    for x in a:
        if x['hits']:print(' ',x['frame'],sorted({(h['kind'],h['masked']) for h in x['hits']}))
