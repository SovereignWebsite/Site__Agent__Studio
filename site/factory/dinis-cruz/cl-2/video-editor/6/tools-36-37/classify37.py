"""classify37.py: every rec-37 OCR match must be a close reading of the public key text on the page, its fingerprint, or the site's address. Anything else is listed."""
import json,difflib,re
KEY="MIICIjANBgkqhkiG9w0BAQEFAAOCAg8AMIICCgKCAgEA0NPRB9xFUgqrwFTNJX30fjbtO2QJsfRCWHlmRjt1-AcpzPTqtameTl57cBa7T6k1TPdbYYkBZZb9XQ8b8hyW3vkQfBD55nB9y0r3XIh".lower()
tr=str.maketrans('0qg9i1jl|','oggglllll')
n=lambda s:s.lower().translate(tr)
K=n(KEY);out={}
for O in 'LP':
    c={'public_key':0,'fingerprint':0,'address':0,'other':[]};low=1
    for h in json.load(open(f'r37/ocr/{O}/raw.json')):
        v=h['raw']
        if h['kind']=='long_secret':
            m=n(re.sub(r'\W','',v));best=max(difflib.SequenceMatcher(None,m,K[i:i+len(m)],autojunk=False).ratio() for i in range(0,max(1,len(K)-len(m)+1)))
            low=min(low,best)
            if best>=.6: c['public_key']+=1;continue
        if h['kind']=='account_id' and difflib.SequenceMatcher(None,v,'274964710965').ratio()>.7: c['fingerprint']+=1;continue
        if h['kind']=='email' and v.endswith('sgit.ai'): c['address']+=1;continue
        c['other'].append((h['frame'],h['pass'],h['kind'],v))
    out[O]=c;print(O,{k:(v if k!='other' else v[:20]) for k,v in c.items()},'lowest match',round(low,2))
