# record-time-entry Specification

## Purpose

TBD - created by archiving change cgnz97-i-0002-record-a-time-entry. Update Purpose after archive.

## Requirements

### Requirement: Own entries only

ID: CGNZ97-R-0002
Recovered from: IV-be93c12d-5a1a2967-001
A user SHALL be able to record entries only for themselves, and to change the hours and note of their own entry only while its week is unlocked.

#### Scenario: Entry recorded for self

ID: CGNZ97-R-0002.01

- **GIVEN** a signed-in Reader
- **WHEN** they save an entry
- **THEN** it is stored with their own user id

#### Scenario: Change in a locked week

ID: CGNZ97-R-0002.02

- **GIVEN** an own entry in a locked week
- **WHEN** the user changes its hours
- **THEN** the change is refused

### Requirement: Notification failure tolerated

ID: CGNZ97-R-0012
Recovered from: IV-be93c12d-7e7a9821-001
A failed call to the Notification service MUST be logged and MUST NOT fail the save or delay its answer beyond 1 second.

#### Scenario: Notification down

ID: CGNZ97-R-0012.01

- **GIVEN** the Notification service returns an error
- **WHEN** an entry is saved
- **THEN** the save succeeds within 1 second and the failure is logged

### Requirement: Save response time

ID: CGNZ97-R-0013
Recovered from: IV-be93c12d-7e7a9821-002
Saving an entry SHALL answer within 1 second at normal load.

#### Scenario: Normal save

ID: CGNZ97-R-0013.01

- **GIVEN** normal load
- **WHEN** an entry is saved
- **THEN** the answer arrives within 1 second

### Requirement: Health endpoint

ID: CGNZ97-R-0014
Recovered from: IV-be93c12d-7e7a9821-003
The application SHALL report its health through a health endpoint.

#### Scenario: Health requested

ID: CGNZ97-R-0014.01

- **GIVEN** the application is running
- **WHEN** the health endpoint is requested
- **THEN** it reports the application is up

### Requirement: Saved entries counter

ID: CGNZ97-R-0015
Recovered from: IV-be93c12d-7e7a9821-004
The application SHALL count saved entries in a counter metric that Prometheus can read.

#### Scenario: Counter increments

ID: CGNZ97-R-0015.01

- **GIVEN** the counter reads N
- **WHEN** an entry is saved
- **THEN** /actuator/prometheus shows N+1

### Requirement: Log line per save

ID: CGNZ97-R-0016
Recovered from: IV-be93c12d-7e7a9821-005
The application SHALL write one structured log line for each save.

#### Scenario: One line per save

ID: CGNZ97-R-0016.01

- **GIVEN** an empty log
- **WHEN** an entry is saved
- **THEN** exactly one structured line for the save is written

### Requirement: Note tidied by the database

ID: CGNZ97-R-0017
Recovered from: IV-be93c12d-a750706a-001
The database SHALL trim spaces at both ends of the note and collapse runs of spaces to one, by a trigger on every insert and update, so every way of saving stores the note the same way.

#### Scenario: Note with extra spaces

ID: CGNZ97-R-0017.01

- **GIVEN** a note " worked on report "
- **WHEN** the entry is inserted or updated by any means
- **THEN** the stored note is "worked on report"

### Requirement: Entry storage

ID: CGNZ97-R-0018
Recovered from: IV-be93c12d-a750706a-002
The product SHALL keep time entries in SQL Server 2022 with the signing-in user's id, date, hours and note, and no other personal data.

#### Scenario: Stored columns

ID: CGNZ97-R-0018.01

- **GIVEN** a saved entry
- **WHEN** its row is read
- **THEN** it holds only user id, date, hours and note

### Requirement: Notify on save

ID: CGNZ97-R-0019
Recovered from: IV-be93c12d-c52a1025-001
On each saved entry the application SHALL send a notification to the Notification service through POST /v1/notifications of contract notification.v1.

#### Scenario: Notification sent

ID: CGNZ97-R-0019.01

- **GIVEN** a valid entry
- **WHEN** it is saved
- **THEN** one POST /v1/notifications is sent to the Notification service

### Requirement: Entry form

ID: CGNZ97-R-0020
Recovered from: IV-be93c12d-e12bff40-001
The product SHALL let a signed-in user record an entry with a Date, Hours and Note through a form whose fields are labelled Date, Hours and Note and which is sent with a Save button.

#### Scenario: Form shown

ID: CGNZ97-R-0020.01

- **GIVEN** a signed-in user
- **WHEN** they open the entry page
- **THEN** fields labelled Date, Hours and Note and a Save button are shown

### Requirement: Browser-side checks

ID: CGNZ97-R-0021
Recovered from: IV-be93c12d-e12bff40-002
The entry form SHALL check in the browser, before sending, that Hours is more than 0 and at most 24 and that Date is not in the future.

#### Scenario: Invalid hours

ID: CGNZ97-R-0021.01

- **GIVEN** the form with Hours 25
- **WHEN** the user presses Save
- **THEN** an error is shown and nothing is sent

#### Scenario: Future date

ID: CGNZ97-R-0021.02

- **GIVEN** the form with a date after today
- **WHEN** the user presses Save
- **THEN** an error is shown and nothing is sent

### Requirement: Server-side validation

ID: CGNZ97-R-0022
Recovered from: IV-be93c12d-e12bff40-003
The server MUST reject a saved entry whose Hours is not more than 0 and at most 24, or whose Date is in the future.

#### Scenario: Hours zero

ID: CGNZ97-R-0022.01

- **GIVEN** a request with Hours 0
- **WHEN** it is sent
- **THEN** the server answers 400 and stores nothing

#### Scenario: Future date

ID: CGNZ97-R-0022.02

- **GIVEN** a request dated tomorrow
- **WHEN** it is sent
- **THEN** the server answers 400 and stores nothing

### Requirement: Locked week refused

ID: CGNZ97-R-0023
Recovered from: IV-be93c12d-e12bff40-004
The server MUST refuse, with a clear message, a save dated in a locked week.

#### Scenario: Save in locked week

ID: CGNZ97-R-0023.01

- **GIVEN** the week of the date is locked
- **WHEN** an entry is saved
- **THEN** the server refuses it with a message that the week is locked
