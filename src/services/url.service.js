import db from "../db/index.js";
import { urlsTable } from "../db/schema.js";
import { eq, and } from "drizzle-orm";

/**
 * Creates a new URL record in the database
 * @param {Object} urlData - URL data object
 * @param {string} urlData.targetUrl - The original URL to shorten
 * @param {string} urlData.shortCode - The generated short code
 * @param {string} urlData.userId - ID of the user creating the URL
 * @returns {Promise<Object>} Created URL record
 */
export const createUrl = async ({ targetUrl, shortCode, userId }) => {
  const [newUrl] = await db.insert(urlsTable).values({
    targetUrl,
    shortCode,
    userId
  }).returning({
    id: urlsTable.id,
    shortCode: urlsTable.shortCode,
    targetUrl: urlsTable.targetUrl,
    userId: urlsTable.userId,
    createdAt: urlsTable.createdAt
  });

  return newUrl;
};

/**
 * Gets a URL by its short code
 * @param {string} shortCode - The short code to look up
 * @returns {Promise<Object|null>} URL record or null if not found
 */
export const getUrlByShortCode = async (shortCode) => {
  const [url] = await db.select().from(urlsTable).where(eq(urlsTable.shortCode, shortCode));
  return url || null;
};

/**
 * Checks if a short code already exists in the database
 * @param {string} shortCode - The short code to check
 * @returns {Promise<boolean>} True if code exists, false otherwise
 */
export const checkShortCodeExists = async (shortCode) => {
  const url = await getUrlByShortCode(shortCode);
  return !!url;
};

/**
 * Gets all URLs created by a specific user
 * @param {string} userId - The user ID
 * @returns {Promise<Array>} Array of URL records
 */
export const getUrlsByUserId = async (userId) => {
  const urls = await db.select({
    id: urlsTable.id,
    shortCode: urlsTable.shortCode,
    targetUrl: urlsTable.targetUrl,
    createdAt: urlsTable.createdAt,
    updatedAt: urlsTable.updatedAt
  }).from(urlsTable).where(eq(urlsTable.userId, userId));

  return urls;
};

/**
 * Deletes a URL by its ID (only if user owns it)
 * @param {string} urlId - The URL ID to delete
 * @param {string} userId - The user ID (for ownership verification)
 * @returns {Promise<boolean>} True if deleted, false if not found or not owned
 */
export const deleteUrlById = async (urlId, userId) => {
  const result = await db.delete(urlsTable)
    .where(and(eq(urlsTable.id, urlId), eq(urlsTable.userId, userId))).returning({id: urlsTable.id, shortCode: urlsTable.shortCode, targetUrl: urlsTable.targetUrl,});  
  return result;
};

/**
 * Updates a URL by its ID (only if user owns it)
 * @param {string} urlId - The URL ID to update
 * @param {string} userId - The user ID (for ownership verification)
 * @param {string} targetUrl - The new target URL
 * @returns {Promise<Object>} Updated URL record
 */
export const updateUrlById = async (urlId, userId, targetUrl) => {
  const result = await db.update(urlsTable)
    .set({ targetUrl })
    .where(and(eq(urlsTable.id, urlId), eq(urlsTable.userId, userId))).returning({id: urlsTable.id, shortCode: urlsTable.shortCode, targetUrl: urlsTable.targetUrl,});
  return result;
};
