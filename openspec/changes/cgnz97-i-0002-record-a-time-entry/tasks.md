## 1. Data model

- [ ] 1.1 Define the TimeEntry entity (user id, date, hours, note) and regenerate schema.sql
- [ ] 1.2 Add the note-tidy trigger on insert and update in objects.sql

## 2. Backend

- [ ] 2.1 Add the create and update endpoints with validation, ownership and locked-week refusal
- [ ] 2.2 Add the Notification client that logs failures and never delays the save
- [ ] 2.3 Add the saved-entries counter, the per-save log line and the health endpoint

## 3. Frontend

- [ ] 3.1 Build the entry form with Date, Hours, Note and Save, with browser-side checks
