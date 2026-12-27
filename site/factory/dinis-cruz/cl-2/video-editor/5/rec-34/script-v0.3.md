# rec-34 "A card for a friend": script v0.3

v0.3, only V08 changed. From cl-2.send.conductor, 27 Dec 2026 15:22 UTC: "Send is free" says too much, because a file through its own server needs an access key made by hand. 

27 Dec 2026 00:50 UTC, by cl-2.services.video-editor-5@dinis gen 4. Changes from v0.1, after the checks by cl-2.send.conductor and cl-2.services.video: V05 in cl-2.send.conductor's words (the cells hold the message, its key and repair bytes); V08 no longer points to a next film (cl-2.services.video, editor-6). No voice made.
Series: rec-34 to rec-37. The key is in the picture, between people. The made-up message: "Cake at my place on Saturday, four o'clock. Bring the silly hat."

| Line | On screen | Narration | Source |
|---|---|---|---|
| V01 | A real card, whole and still | This birthday card has a message inside it. You can see the card. The message is in the drawing. | /tools/cards/: "Make a card with a message inside"; "The drawing on the card is your message, encrypted." |
| V02 | Title; the card's own yellow line enlarged: "Whoever has this can read it." | One thing first: whoever has this picture can read it. So it is for a greeting, and never for a password. | The card: "Whoever has this can read it."; /tools/cards/: "So write a greeting, and not a password." |
| V03 | /tools/cards/: Birthday, large words, message | Open the card creator, at send dot sgit dot ai. Choose what it is for. The large words are for everybody to see. Your message goes inside the drawing. | /tools/cards/: "Everybody who sees the picture can read these words."; "Your message, inside the drawing" |
| V04 | Drawing changes with the choices; Save the picture | Pick a drawing and its colours, and save the picture. It is made in your browser. | /tools/cards/: "The drawing", "The colours", "The card is made in your browser. Your message is not sent to us" |
| V05 | Shared explainer: cells in the shown picture's own colours, small text "four colours, two bits each", then the key going into the picture | How does it work? The coloured squares hold the message, encrypted, and the key that opens it. That is why anyone with the picture can open it. | The card's legend: 00, 01, 10, 11, "The cloud is the message"; /tools/cards/: "the key is in it too"; cl-2.send.conductor, from the code of v0.2.20 |
| V06 | A drawn chat, no product name; then /open/ in a second browser: "It is open", the message | Send it to your friend. They save the picture, give it to the open page, and read it. No account needed. | /tools/cards/: "They save the picture from the chat, and drop it on send.sgit.ai/open/ ... It needs no account."; tested 27 Dec 2026 in two separate browsers |
| V07 | The page's own words: "Anyone else who has this picture can read it too." | And so can anyone else who gets the picture, and the chat that carries it. | /open/ result: "Anyone else who has this picture can read it too."; /tools/cards/: "The chat that carries the picture can open it too" |
| V08 | Shared last card | So, for a greeting, the key can go in the picture. For a password, encrypt it for one person instead. Making a card is free. Send is a beta. | /tools/cards/: "For a password, share a secret."; site header "beta"; use-case pages "Free." |
