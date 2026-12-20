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
