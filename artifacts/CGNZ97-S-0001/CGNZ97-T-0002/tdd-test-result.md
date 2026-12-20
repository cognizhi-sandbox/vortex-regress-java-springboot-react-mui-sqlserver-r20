---
ticket: CGNZ97-T-0002
---
# TDD result

## Notes

Platform-recorded runs (cases CGNZ97-C-0001 to C-0008):

- Red: run `ff790962-1110-473f-8fa4-cac1cfb14894` at commit 291e2fc, valid. Unit cases failed on the throwing stubs (C-0002, C-0006, C-0007), shell, landing and e2e cases on assertions (C-0001, C-0003, C-0004, C-0005, C-0008).
- Green: run `0368ac52-5510-462e-81d4-7f5439fc350e` at commit dc245fe, valid; all eight cases pass; the locked acceptance run `8f81c0ad-3087-4fd5-aec5-7e2420cd3bcc` passed for all eight cases.
- Final green: run `a6cf7b9b-8e1e-41ff-aa54-38fdbf56660a` at commit 53a474d, valid; locked acceptance run `d2b2d99d-47dd-4648-8efc-3f93576854fb` passed for all eight cases.
- Later commits (design fixes, review fixes) re-ran the full gate locally, see summary.md.
- `modified_after_red`: AppShell.test.tsx and ReviewEntriesPage.test.tsx gained `vi.fn` type parameters only (lint rule), no assertion changed; later the tests gained a QueryClientProvider/MemoryRouter wrapper and extra tests (mobile nav, Admin note), no assertion weakened.
