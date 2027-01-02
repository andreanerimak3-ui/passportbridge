# Synthetic scanner benchmark

2027-01-02. Scanner blob: `72825a5fb806524132016c191efbf61cbaac279d`.

Run `node benchmark.js` from the repository root with Node.js 18+.

Local result: 11/11 assertions passed (9 functional checks and 2 characterization checks of limitations). Fixtures are synthetic, not third-party passports. External OpenEPCIS repository README retrieval returned 404; no external interoperability result is claimed.

Functional checks: object acceptance, malformed JSON rejection, array rejection, null rejection, missing identifier warning, stable key ordering, changed capacity detection, removed field detection, size limit.

Known limitations: JSON-LD array-valued @type is flagged as missing; duplicate JSON keys are silently collapsed by JSON.parse. A passing characterization assertion confirms these limitations, not correct handling. No schema conformance, regulatory certification, signature verification, live monitoring or browser end-to-end testing is established by this benchmark.
