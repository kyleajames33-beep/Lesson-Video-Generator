# Brief 285: Azure Australian voice pilot (free tier only)

Read `00-standing-rules.md`. Do not spawn sub-agents. Make no design edits and no commits. Never print, log or commit a key. Run only when production voicing is idle, outside 18:30 to 19:00, under both production locks. This brief comes after brief 284.

## Why (root, 29 November 2026)

The owner rejected Kokoro on listening: its timing, pauses and syllable stress sound wrong. Azure Speech has about 15 Australian neural voices, and it lets us mark stress and pauses directly in SSML. The owner has created a free Speech resource (`hscscience-speech`, Australia East, **Free F0** tier, in resource group `hscscience-voice`).

## Hard money rule (owner, 29 November 2026)

**No real money.** Use only the free F0 resource.
- Never change its pricing tier, never create another resource, and never upgrade the subscription.
- If Azure returns a quota or tier error, stop and report it. Do not work around it.
- The whole pilot must stay under 30,000 characters, far inside F0's 500,000 a month. Record the character total in the hand-in.

## Key

The owner saves the key in `secrets/azure-speech.json` as `{"key": "...", "region": "australiaeast"}`. If the file is missing, stop and report that. Read the key only inside the script process; never echo it.

## Task

1. **Use the official SDK or REST API.** Install the official Microsoft `azure-cognitiveservices-speech` Python package from PyPI into a new venv at `work/brief285/venv`, calling the venv Python directly. Alternatively, use the REST endpoint `https://australiaeast.tts.speech.microsoft.com/cognitiveservices/v1`. Record the version and SHA-256 of whatever you install.
2. **List the voices.** Call the voices list endpoint and save every `en-AU` voice (name, gender, voice type, styles, and whether it is a neural or HD voice) to `work/brief285/en-au-voices.json`. That file is the authority on what exists.
3. **Choose voices.** Pick four voices: `en-AU-NatashaNeural`, `en-AU-WilliamNeural` (or `en-AU-WilliamMultilingualNeural` if listed), any en-AU HD voice the list shows (for example Isla), and one more en-AU voice with the most natural-sounding style options. Explain the choice.
4. **Use the same three reference scenes as brief 281**, so the owner can compare like for like:
   - Google Physics v09 `moment-arm`;
   - ElevenLabs Biology b9 `gametes`;
   - Google Maths Advanced f05 `scene-04`.

   Use the exact recorded narration text.
5. **Make two takes per voice and scene:**
   - **Plain:** the text as written, with no SSML beyond the voice tag.
   - **Tuned:** SSML with `<prosody rate>` near our real rate (about 13.3 characters per second), `<break>` only at real content shifts, `<emphasis>` on the one or two words the sentence is about, and `<phoneme>` for maths and science terms that come out wrong (for example sine, allele, homozygous).

   Keep every narration word unchanged in both takes. Record each SSML string.
6. **Run our checks on every take:** the alignment check (`scripts/align-google-scene.py`), the word comparison, the edge rule and the rate. Report each result; these checks inform the owner, they don't decide.
7. **Build `work/brief285/compare.html`**, modelled on `work/brief281/compare.html`. For each scene, show the current production take first, then each Azure voice (plain and tuned) with its check results.

## Hand-in to `status.md`

Report:
- the en-AU voice list summary;
- the voices tried, and the character total used;
- the check results per take;
- any pronunciation fixes made;
- the path to `compare.html`.

The owner decides by listening. Make no production, routing or release change.
