# One page, one door, two worlds: script, v0.1

1. **one-page** (8 s): One web page. One door. Two worlds: real AWS, or a twin of it. No server. No long-lived AWS keys. Here is how.
2. **sign-in** (15 s): You sign in with Google. Google gives the page a signed ID token: who you are. The page trades it at AWS STS for credentials that last one hour, accepted only for this site, and only for you.
3. **signing** (14 s): After that, the page signs every AWS call itself, with Signature Version 4, in WebCrypto. No SDK. No server in between. Where a service answers a browser, the call is live. The rest are read from the twin.
4. **two-worlds** (25 s): Every one of those calls goes through one door. Behind it: real AWS, or the twin, answering in AWS's own formats, quirks included. The same code runs against both. In twin mode, an unknown call stops at the door, and a test checks no twin call reaches AWS. So load an attack, or a surge, and break it safely.
5. **plans** (12 s): Nothing changes AWS by surprise. Every change is a plan: now, and after. You press Approve. For a policy, the page re-reads AWS first, then applies.
6. **today** (8 s): Where the stack is deployed, sign-in, S3, costs, stacks and IAM answer live. Six services still run on the twin.
7. **close** (6 s): One page. One door. Two worlds. The Sovereign Website AWS platform.
