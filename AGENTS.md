# Agent guidance

Enforce requirements with types, lint rules, tests, or CI. Remove prose that repeats code or checks.
Turn recurring failures into regression tests or lint rules.

Reserve brief instructions, rules, and skills for judgment calls. Before adding guidance, measure its effect.

1. Pick a real task. Define the scoring rubric and stress tests in advance.
2. Run three isolated trials each with full, domain-only, and minimal guidance. Change only the guidance.
3. Audit transcripts for leaks. Distinguish files opened from text supplied in the prompt.
4. Use automated probes and a separate judge to score anonymous diffs and builds.
5. Start with the shortest version. Keep a longer version only if its median improves by at least 2 points out of 10.
