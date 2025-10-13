/**
 * Database configuration helper
 * Centralized database path resolution
 */

import { APP_CONFIG } from "./simple-config";

/**
 * Get database path from config or environment
 */
export function getDatabasePath(customPath?: string): string {
	// Priority: customPath > environment variable > default config
	if (customPath) {
		return customPath;
	}

	const envPath = process.env[APP_CONFIG.database.environmentVariable];
	if (envPath) {
		return envPath;
	}

	return APP_CONFIG.database.defaultPath;
}

/**
 * Get default database path
 */
export function getDefaultDatabasePath(): string {
	return APP_CONFIG.database.defaultPath;
}

/**
 * Check if using memory database
 */
export function isMemoryDatabase(path: string): boolean {
	return path === ":memory:";
}
