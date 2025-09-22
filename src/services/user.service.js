import db from "../db/index.js";
import { usersTable } from "../db/schema.js";
import { eq } from "drizzle-orm";

export const createUser = async (user) => {
    const [newUser] = await db.insert(usersTable)
    .values(user)
    .returning({
        id: usersTable.id,
            firstName: usersTable.firstName,
            lastName: usersTable.lastName,
            email: usersTable.email,
            createdAt: usersTable.createdAt
    });
    return newUser;
};

export const getUserByEmail = async (email) => {
    const [user] = await db.select().from(usersTable).where(eq(usersTable.email, email)).returning({
        id: usersTable.id,
        firstName: usersTable.firstName,
        lastName: usersTable.lastName,
        email: usersTable.email,
        createdAt: usersTable.createdAt,
        updatedAt: usersTable.updatedAt
    });
    return user;
};

export const getUserCredentialsByEmail = async (email) => {
    const [user] = await db.select({
        id: usersTable.id,
        email: usersTable.email,
        password: usersTable.password,
        salt: usersTable.salt
    }).from(usersTable).where(eq(usersTable.email, email));
    return user;
};