# One page, one door, two worlds: script, v0.3

1. **cover** (5 s): This one web page works on your real AWS, or on a twin of it that you can safely break.
2. **one-page** (9 s): No server. No long-lived AWS keys. One door decides which world answers. Here is how.
3. **sign-in** (12 s): You sign in with Google. Google gives the page a signed ID token: who you are. The page trades it at AWS STS for credentials that last one hour, accepted only for this site, and only for you.
4. **signing** (15 s): After that, the page signs every AWS call itself, with Signature Version 4, in WebCrypto. No SDK. The signature proves the call came from these credentials, and was not changed. Where a service answers a browser, the call is live. The rest are read from the twin.
5. **two-worlds** (19 s): Every one of those calls goes through one door. Behind it: real AWS, or the twin, answering in AWS's own formats, quirks included. The same code runs against both. In twin mode, an unknown call stops at the door, and a test checks no twin call reaches AWS. So load an attack, or a surge, and break it safely.
6. **plans** (10 s): Nothing changes AWS by surprise. Every change is a plan: now, and after. For a trust policy, you press Approve, and the page re-reads AWS first, then applies.
7. **today** (10 s): Where the stack is deployed, sign-in, S3, costs, stacks and IAM answer live. Six services still run on the twin.
8. **close** (6 s): One page. One door. Two worlds. The Sovereign Website AWS platform.
