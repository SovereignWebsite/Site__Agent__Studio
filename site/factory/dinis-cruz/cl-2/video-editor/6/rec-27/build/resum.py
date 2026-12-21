import json,glob,sys,os
for O in ('L','P'):
    fs=sorted(f for f in glob.glob(f'ocr/{O}/frames/f*.json'))
    keep=[]
    for f in fs:
        r=json.load(open(f)); h=[x for x in r['hits'] if not (x['kind']=='long_secret' and x['masked'].startswith('fiv') and x['masked'].endswith('...36'))]
        if h: keep.append((r['frame'],[(x['pass'],x['kind'],x['masked']) for x in h]))
    print(O,len(fs),'frames,',len(keep),'with hits after removing the article link')
    for k in keep: print(' ',k)
    json.dump({'unique_frames':len(fs),'frames_with_hits':len(keep),'hits':keep,'filter':'long_secret "fiv...36" = the on-screen article link five-identities-for-media-provenance'},open(f'ocr/{O}/report-filtered.json','w'),indent=1)
