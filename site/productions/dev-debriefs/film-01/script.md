# One page, one door, two worlds: script, v0.2

1. **one-page** (13 s): One web page. One door. Two worlds: real AWS, or a twin of it. No server. No long-lived AWS keys. Here is how.
2. **sign-in** (12 s): You sign in with Google. Google gives the page a signed ID token: who you are. The page trades it at AWS STS for credentials that last one hour, accepted only for this site, and only for you.
3. **signing** (15 s): After that, the page signs every AWS call itself, with Signature Version 4, in WebCrypto. No SDK. The signature proves the call came from these credentials, and was not changed. Where a service answers a browser, the call is live. The rest are read from the twin.
4. **two-worlds** (20 s): Every one of those calls goes through one door. Behind it: real AWS, or the twin, answering in AWS's own formats, quirks included. The same code runs against both. In twin mode, an unknown call stops at the door, and a test checks no twin call reaches AWS. So load an attack, or a surge, and break it safely.
5. **plans** (10 s): Nothing changes AWS by surprise. Every change is a plan: now, and after. For a trust policy, you press Approve, and the page re-reads AWS first, then applies.
6. **today** (10 s): Where the stack is deployed, sign-in, S3, costs, stacks and IAM answer live. Six services still run on the twin.
7. **close** (7 s): One page. One door. Two worlds. The Sovereign Website AWS platform.
