# review-entries Specification

## Purpose

TBD - created by archiving change cgnz97-i-0003-review-entries. Update Purpose after archive.

## Requirements

### Requirement: Everyone's entries control

ID: CGNZ97-R-0001
Recovered from: IV-be93c12d-566b5796-001
An Admin SHALL be offered a control labelled Everyone's entries that switches the table to all users' entries.

#### Scenario: Admin switches the table

ID: CGNZ97-R-0001.01

- **GIVEN** an Admin viewing the table of their own entries
- **WHEN** the Admin selects Everyone's entries
- **THEN** the table lists the entries of all users

### Requirement: Locked week blocks changes

ID: CGNZ97-R-0003
Recovered from: IV-be93c12d-5a1a2967-002
Once a week is locked, no entry dated in that week SHALL be added or changed by any user, Admins included.

#### Scenario: Reader adds to a locked week

ID: CGNZ97-R-0003.01

- **GIVEN** the week of 2026-12-14 is locked
- **WHEN** a Reader saves an entry dated 2026-12-16
- **THEN** the save is refused and nothing is stored

#### Scenario: Admin changes in a locked week

ID: CGNZ97-R-0003.02

- **GIVEN** the week of 2026-12-14 is locked
- **WHEN** an Admin changes an entry dated 2026-12-15
- **THEN** the change is refused

### Requirement: Reader cannot lock

ID: CGNZ97-R-0004
Recovered from: IV-be93c12d-5a1a2967-003
A Reader MUST NOT be able to lock a week.

#### Scenario: Reader tries to lock

ID: CGNZ97-R-0004.01

- **GIVEN** a signed-in Reader
- **WHEN** the Reader requests to lock a week
- **THEN** the server answers 403 and no week is locked

### Requirement: Own entries table

ID: CGNZ97-R-0005
Recovered from: IV-be93c12d-5dcf551e-001
A user SHALL see their own entries, newest first, in a table they can sort.

#### Scenario: Default order

ID: CGNZ97-R-0005.01

- **GIVEN** a user with entries on three dates
- **WHEN** the table is shown
- **THEN** only the user's entries appear, newest date first

#### Scenario: User sorts

ID: CGNZ97-R-0005.02

- **GIVEN** the table is shown
- **WHEN** the user sorts by hours
- **THEN** the rows are ordered by hours

### Requirement: Daily totals chart

ID: CGNZ97-R-0006
Recovered from: IV-be93c12d-5dcf551e-002
The product SHALL show a chart of total hours per day, whose totals are read from a database view and not computed by the page.

#### Scenario: Chart shows totals

ID: CGNZ97-R-0006.01

- **GIVEN** a user with 3 and 4 hours on one date
- **WHEN** the chart is shown
- **THEN** that date shows 7 hours as returned by the database view

### Requirement: Reader refused everyone's entries

ID: CGNZ97-R-0007
Recovered from: IV-be93c12d-5dcf551e-003
A Reader MUST NOT be offered the Everyone's entries control, and the server MUST refuse a Reader's request for other users' entries.

#### Scenario: Control hidden

ID: CGNZ97-R-0007.01

- **GIVEN** a signed-in Reader
- **WHEN** the page is shown
- **THEN** no Everyone's entries control is offered

#### Scenario: Server refuses

ID: CGNZ97-R-0007.02

- **GIVEN** a signed-in Reader
- **WHEN** the Reader requests all users' entries directly
- **THEN** the server answers 403

### Requirement: Holiday markers

ID: CGNZ97-R-0008
Recovered from: IV-be93c12d-5dcf551e-004
The chart SHALL mark the public holidays of the user's country, read from the Holidays service through GET /api/v3/PublicHolidays/{year}/{countryCode} of contract holidays.v3.

#### Scenario: Holidays marked

ID: CGNZ97-R-0008.01

- **GIVEN** the Holidays service returns a holiday for the user's country
- **WHEN** the chart is shown
- **THEN** that date carries a holiday marker

### Requirement: User's country

ID: CGNZ97-R-0009
Recovered from: IV-be93c12d-5dcf551e-005
The user's country SHALL come from a claim in the sign-in token, with a configured default country when the claim is missing.

#### Scenario: Claim present

ID: CGNZ97-R-0009.01

- **GIVEN** a token whose country claim is NZ
- **WHEN** holidays are requested
- **THEN** the country code NZ is used

#### Scenario: Claim missing

ID: CGNZ97-R-0009.02

- **GIVEN** a token without the country claim
- **WHEN** holidays are requested
- **THEN** the configured default country is used

### Requirement: Holidays failure

ID: CGNZ97-R-0010
Recovered from: IV-be93c12d-5dcf551e-006
When the Holidays service fails, the chart SHALL show without holiday markers and the page MUST NOT fail.

#### Scenario: Service down

ID: CGNZ97-R-0010.01

- **GIVEN** the Holidays service answers an error or times out
- **WHEN** the page is shown
- **THEN** the chart shows with no markers and the page loads

### Requirement: Admin locks a week

ID: CGNZ97-R-0011
Recovered from: IV-be93c12d-5dcf551e-007
An Admin SHALL be able to lock a week, running Monday to Sunday, through a stored procedure in the database that the application calls and that writes the locked-weeks table.

#### Scenario: Admin locks

ID: CGNZ97-R-0011.01

- **GIVEN** a signed-in Admin
- **WHEN** the Admin locks the week containing a Wednesday
- **THEN** the stored procedure writes the locked-weeks row for that Monday and the week runs Monday to Sunday
