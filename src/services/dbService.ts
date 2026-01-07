import * as SQLite from 'expo-sqlite';

export type Link = {
  id?: number;
  url: string;
  title: string;
  description: string;
  image_url: string;
  date_added: string;
  tags: string; // JSON string of tags
};

const DATABASE_NAME = 'linker.db';

export const dbService = {
  async init() {
    const db = await SQLite.openDatabaseAsync(DATABASE_NAME);
    await db.execAsync(`
      PRAGMA journal_mode = WAL;
      CREATE TABLE IF NOT EXISTS links (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        url TEXT NOT NULL,
        title TEXT,
        description TEXT,
        image_url TEXT,
        date_added DATETIME DEFAULT CURRENT_TIMESTAMP,
        tags TEXT
      );
    `);
    return db;
  },

  async addLink(link: Omit<Link, 'id' | 'date_added'>) {
    const db = await SQLite.openDatabaseAsync(DATABASE_NAME);
    const result = await db.runAsync(
      'INSERT INTO links (url, title, description, image_url, tags) VALUES (?, ?, ?, ?, ?)',
      [link.url, link.title, link.description, link.image_url, link.tags]
    );
    return result.lastInsertRowId;
  },

  async getLinks(): Promise<Link[]> {
    const db = await SQLite.openDatabaseAsync(DATABASE_NAME);
    const allRows = await db.getAllAsync<Link>('SELECT * FROM links ORDER BY date_added DESC');
    return allRows;
  },

  async deleteLink(id: number) {
    const db = await SQLite.openDatabaseAsync(DATABASE_NAME);
    await db.runAsync('DELETE FROM links WHERE id = ?', [id]);
  },

  async updateLink(id: number, updates: Partial<Link>) {
    const db = await SQLite.openDatabaseAsync(DATABASE_NAME);
    const fields = Object.keys(updates).map(key => `${key} = ?`).join(', ');
    const values = Object.values(updates);
    await db.runAsync(`UPDATE links SET ${fields} WHERE id = ?`, [...values, id]);
  }
};
