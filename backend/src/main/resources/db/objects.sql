-- What Hibernate cannot make, run after it creates the tables. {schema} is this process's own
-- schema; a line holding GO ends a statement.
CREATE VIEW {schema}.app_user_name AS SELECT id, name FROM {schema}.app_user
GO
CREATE PROCEDURE {schema}.rename_user @id bigint, @name nvarchar(200) AS
BEGIN
  SET NOCOUNT ON;
  IF NOT EXISTS (SELECT 1 FROM {schema}.app_user WHERE id = @id)
    THROW 50001, N'No user has that id.', 1;
  UPDATE {schema}.app_user SET name = @name WHERE id = @id;
END
GO
CREATE TRIGGER {schema}.app_user_email_lower ON {schema}.app_user AFTER INSERT, UPDATE AS
BEGIN
  SET NOCOUNT ON;
  UPDATE u SET email = LOWER(u.email)
    FROM {schema}.app_user u JOIN inserted i ON i.id = u.id
    WHERE u.email COLLATE Latin1_General_CS_AS <> LOWER(u.email);
END
GO
CREATE TRIGGER {schema}.time_entries_tidy_note ON {schema}.time_entries AFTER INSERT, UPDATE AS
BEGIN
  SET NOCOUNT ON;
  UPDATE t SET note = LTRIM(RTRIM(REPLACE(REPLACE(REPLACE(t.note, N' ', NCHAR(1) + NCHAR(2)), NCHAR(2) + NCHAR(1), N''), NCHAR(1) + NCHAR(2), N' ')))
    FROM {schema}.time_entries t JOIN inserted i ON i.id = t.id
    WHERE t.note IS NOT NULL;
END
GO
CREATE TRIGGER {schema}.time_entries_locked_week ON {schema}.time_entries AFTER INSERT, UPDATE AS
BEGIN
  SET NOCOUNT ON;
  IF EXISTS (
    SELECT 1 FROM inserted i
    JOIN {schema}.locked_week w
      ON w.week_start = DATEADD(day, -(DATEDIFF(day, '19000101', i.entry_date) % 7), i.entry_date))
  BEGIN
    THROW 50002, N'The week is locked: no entry dated in it can be added or changed.', 1;
  END
END
GO
CREATE VIEW {schema}.v_daily_hours AS
  SELECT user_id, entry_date, SUM(hours) AS total_hours
  FROM {schema}.time_entries
  GROUP BY user_id, entry_date
GO
CREATE PROCEDURE {schema}.usp_lock_week @any_date date, @locked_by nvarchar(200) AS
BEGIN
  SET NOCOUNT ON;
  SET XACT_ABORT ON;
  -- 1900-01-01 was a Monday, so the remainder is the days since this week's Monday.
  DECLARE @monday date = DATEADD(day, -(DATEDIFF(day, '19000101', @any_date) % 7), @any_date);
  BEGIN TRANSACTION;
  IF NOT EXISTS (SELECT 1 FROM {schema}.locked_week WHERE week_start = @monday)
  BEGIN
    INSERT INTO {schema}.locked_week (week_start, locked_by, locked_at)
      VALUES (@monday, @locked_by, SYSDATETIMEOFFSET());
    INSERT INTO {schema}.week_lock_audit (actor_user_id, action, week_start, created_at)
      VALUES (@locked_by, N'lock-week', @monday, SYSDATETIMEOFFSET());
  END
  COMMIT TRANSACTION;
  SELECT @monday AS week_start;
END
GO
