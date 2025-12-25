// src/data/db/migrations.ts
import { SQLiteBindParams, SQLiteDatabase } from "expo-sqlite";
import { safeRun, safeExec } from "./utils";
import first_tables from "./__migrations__/version_1_0_0";


async function deleteEverything(db: SQLiteDatabase) {
	await safeExec(db,
		`DROP TABLE IF EXISTS chores;`
	)
}

export async function migrateDbIfNeeded(db: SQLiteDatabase) {
	
  const DATABASE_VERSION: number = 10000

  const { user_version } = await db.getFirstAsync<{ user_version: number }>(
    "PRAGMA user_version"
  );

	// deleteEverything(db)
	

  if (user_version >= DATABASE_VERSION) return;

  if (user_version < 10000) {
		const result = await first_tables(
				db, 
				DATABASE_VERSION, 
			)
		if (DATABASE_VERSION === 10000) {
			const [Version, Tables] = result
			console.log("Database Version: ", Version)
			console.log("Tables: ", Tables)
		} else {
			console.log(result)
		}
  }

}