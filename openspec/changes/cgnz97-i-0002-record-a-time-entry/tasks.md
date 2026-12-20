## 1. Data model

- [ ] 1.1 Define the TimeEntry entity (user id, date, hours, note) and regenerate schema.sql (CGNZ97-T-0007; CGNZ97-R-0018, CGNZ97-R-0002)
- [ ] 1.2 Add the note-tidy trigger on insert and update in objects.sql (CGNZ97-T-0007; CGNZ97-R-0017)

## 2. Backend

- [ ] 2.1 Add the create and update endpoints with validation, ownership and locked-week refusal (CGNZ97-T-0007; CGNZ97-R-0002, CGNZ97-R-0022, CGNZ97-R-0023)
- [ ] 2.2 Add the Notification client that logs failures and never delays the save (CGNZ97-T-0007; CGNZ97-R-0012, CGNZ97-R-0019, CGNZ97-R-0013)
- [ ] 2.3 Add the saved-entries counter, the per-save log line and the health endpoint (CGNZ97-T-0007; CGNZ97-R-0014, CGNZ97-R-0015, CGNZ97-R-0016)

## 3. Frontend

- [ ] 3.1 Build the entry form with Date, Hours, Note and Save, with browser-side checks (CGNZ97-T-0007; CGNZ97-R-0020, CGNZ97-R-0021)
