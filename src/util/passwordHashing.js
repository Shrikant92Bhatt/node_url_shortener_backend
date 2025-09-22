import { createHash, randomBytes } from "crypto";

export const salt = randomBytes(256).toString("hex");

export const hashPassword = (password) => {
    const hashedPassword = createHash("sha256", salt).update(password).digest("hex");
    return hashedPassword;
};


export const verifyPassword = (password, hashedPasswordFromDatabase, salt) => {
    const hashedPassword = createHash("sha256", salt).update(password).digest("hex");
    return hashedPassword === hashedPasswordFromDatabase;
};
