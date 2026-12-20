import java.sql.*;
import java.util.*;

/**
 * Direct SQL for CGNZ97-C-0030. Run as `java -cp <mssql-jdbc jar> Sql.java <rawNote> <updatedRawNote>`
 * with DATABASE_URL, DATABASE_USER and DATABASE_PASSWORD set (the application's own database).
 * It finds the running application's schema (a throwaway schema whose session lock is held) and the
 * table with a note column, INSERTs a row with the raw note by SQL, reads the stored note, UPDATEs
 * the note by SQL, reads it again, deletes the row, and prints "inserted=<note>" and "updated=<note>".
 */
public class Sql {
  public static void main(String[] a) throws Exception {
    try (Connection c = DriverManager.getConnection(
        System.getenv("DATABASE_URL"), System.getenv("DATABASE_USER"), System.getenv("DATABASE_PASSWORD"))) {
      String schema = null, table = null;
      try (PreparedStatement p = c.prepareStatement(
          "SELECT TOP 1 s.name, t.name FROM sys.schemas s JOIN sys.tables t ON t.schema_id = s.schema_id"
              + " JOIN sys.columns k ON k.object_id = t.object_id AND k.name = 'note'"
              + " WHERE s.name LIKE 't[_]%' AND APPLOCK_TEST('public', s.name, 'Exclusive', 'Session') = 0"
              + " ORDER BY s.schema_id DESC");
          ResultSet r = p.executeQuery()) {
        if (r.next()) { schema = r.getString(1); table = r.getString(2); }
      }
      if (schema == null) throw new IllegalStateException("no schema with a table holding a note column");
      String q = "[" + schema + "].[" + table + "]";

      List<String> cols = new ArrayList<>(), vals = new ArrayList<>();
      try (PreparedStatement p = c.prepareStatement(
          "SELECT k.name, ty.name, k.is_nullable, k.is_identity, k.is_computed, k.default_object_id"
              + " FROM sys.columns k JOIN sys.types ty ON ty.user_type_id = k.user_type_id"
              + " WHERE k.object_id = OBJECT_ID(?) ORDER BY k.column_id")) {
        p.setString(1, q);
        try (ResultSet r = p.executeQuery()) {
          while (r.next()) {
            String n = r.getString(1), ty = r.getString(2);
            if (r.getBoolean(4) || r.getBoolean(5)) continue;
            if (n.equals("note")) { cols.add(n); vals.add("?"); continue; }
            if (r.getBoolean(3) || r.getInt(6) != 0) continue;
            cols.add(n);
            vals.add(switch (ty) {
              case "date", "datetime", "datetime2", "smalldatetime" -> "'2000-01-03'";
              case "decimal", "numeric", "float", "real", "money", "int", "bigint", "smallint", "tinyint", "bit" -> "1";
              default -> "N'sql-test'";
            });
          }
        }
      }
      String id;
      try (PreparedStatement p = c.prepareStatement(
          "INSERT INTO " + q + " (" + String.join(",", cols.stream().map(x -> "[" + x + "]").toList()) + ") VALUES ("
              + String.join(",", vals) + ")", Statement.RETURN_GENERATED_KEYS)) {
        p.setString(1, a[0]);
        p.executeUpdate();
        try (ResultSet g = p.getGeneratedKeys()) { g.next(); id = g.getString(1); }
      }
      String key = "(SELECT TOP 1 name FROM sys.columns WHERE object_id = OBJECT_ID('" + q + "') AND is_identity = 1)";
      String idCol;
      try (Statement s = c.createStatement(); ResultSet r = s.executeQuery("SELECT " + key)) { r.next(); idCol = r.getString(1); }
      try {
        System.out.println("inserted=" + note(c, q, idCol, id));
        try (PreparedStatement p = c.prepareStatement("UPDATE " + q + " SET [note] = ? WHERE [" + idCol + "] = ?")) {
          p.setString(1, a[1]);
          p.setString(2, id);
          p.executeUpdate();
        }
        System.out.println("updated=" + note(c, q, idCol, id));
      } finally {
        try (PreparedStatement p = c.prepareStatement("DELETE FROM " + q + " WHERE [" + idCol + "] = ?")) {
          p.setString(1, id);
          p.executeUpdate();
        }
      }
    }
  }

  static String note(Connection c, String q, String idCol, String id) throws SQLException {
    try (PreparedStatement p = c.prepareStatement("SELECT [note] FROM " + q + " WHERE [" + idCol + "] = ?")) {
      p.setString(1, id);
      try (ResultSet r = p.executeQuery()) { r.next(); return r.getString(1); }
    }
  }
}
