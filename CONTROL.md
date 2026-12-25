# Chashma — Worker control

**Owner handoff: 2026-12-25.** The 10 Instant queues are paused. The sole Codex worker now owns the 120 initial candidate assignments. Read the live single-worker files on branch `chashma-codex`.

- [Codex runbook](https://github.com/Khayom1/Chashma/blob/chashma-codex/CODEX_RUN.md)
- [Consolidated queue](https://github.com/Khayom1/Chashma/blob/chashma-codex/CODEX_QUEUE.json)
- [Codex status journal](https://github.com/Khayom1/Chashma/issues/16)
- [Historical registry](registry.json)

Old worker journals are preserved. CH-01 posted STARTED without finishing a task; CH-02 reported a ref-read error; others had no events at handoff. No Codex run was started by this commit. Work must be substantive and verifiable; the candidate ceiling is not a required PR count.
