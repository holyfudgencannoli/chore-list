import { safeExec } from "../utils";
import { SQLiteDatabase, SQLiteRunResult } from "expo-sqlite";

export default async function first_tables(db: SQLiteDatabase, version: number): Promise<string[] | string> {  
  await safeExec(db, "PRAGMA journal_mode = 'wal';")
    
	await safeExec(db,
		`CREATE TABLE IF NOT EXISTS chores (
			id INTEGER PRIMARY KEY AUTOINCREMENT,
			name VARCHAR,
			usage_unit notes
		);`
	)


	if (
		version === 10000
	) {

		await safeExec(db, `PRAGMA user_version = ${version}`);

		const tables: any = db.getAllAsync(
			`SELECT name FROM sqlite_master WHERE type='table';`
		);

		const Version = `App Version === ${version}`
		const Tables = `Tables in DB:, ${await tables.map(t => t.name)}`
		
		return [Version, Tables]
	} else {
		return `➡️ Continuing Migration to Version ${version}`
	}
    


  
}