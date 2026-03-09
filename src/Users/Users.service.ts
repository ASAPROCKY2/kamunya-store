import { eq, sql } from "drizzle-orm";
import db from "../Drizzle/db";
import { UsersTable } from "../Drizzle/schema";

/* =====================================================
   CREATE USER
   (Controller should handle password hashing and role restrictions)
===================================================== */
export const createUserService = async (user: any) => {
  await db.insert(UsersTable).values(user);
  return "User created successfully";
};

/* =====================================================
   GET USER BY EMAIL
===================================================== */
export const getUserByEmailService = async (email: string) => {
  return await db.query.UsersTable.findFirst({
    where: sql`${UsersTable.email} = ${email}`,
  });
};

/* =====================================================
   USER LOGIN SERVICE
===================================================== */
export const userLoginService = async (email: string) => {
  const userExist = await db.query.UsersTable.findFirst({
    columns: {
      userID: true,
      fullName: true,
      email: true,
      password: true,
      role: true,
      isActive: true,
      imageURL: true,
      createdAt: true,
      updatedAt: true,
    },
    where: sql`${UsersTable.email} = ${email}`,
  });

  if (!userExist) {
    throw new Error("User not found");
  }

  if (!userExist.isActive) {
    throw new Error("User account is disabled");
  }

  return userExist;
};

/* =====================================================
   UPDATE LAST LOGIN (Optional if you want to track login)
===================================================== */
export const updateLastLoginService = async (userID: number) => {
  await db
    .update(UsersTable)
    .set({ updatedAt: new Date() })
    .where(eq(UsersTable.userID, userID));
};

/* =====================================================
   GET ALL USERS
===================================================== */
export const getUsersService = async () => {
  return await db.query.UsersTable.findMany();
};

/* =====================================================
   GET USER BY ID
===================================================== */
export const getUserByIdService = async (id: number) => {
  return await db.query.UsersTable.findFirst({
    where: eq(UsersTable.userID, id),
  });
};

/* =====================================================
   UPDATE USER
   (Controller should handle role change protection)
===================================================== */
export const updateUserService = async (id: number, updates: Partial<any>) => {
  const allowedUpdates = { ...updates };

  await db
    .update(UsersTable)
    .set(allowedUpdates)
    .where(eq(UsersTable.userID, id));

  return "User updated successfully";
};

/* =====================================================
   DELETE USER
   (Controller should prevent deleting last admin if needed)
===================================================== */
export const deleteUserService = async (id: number) => {
  await db
    .delete(UsersTable)
    .where(eq(UsersTable.userID, id));

  return "User deleted successfully";
};

/* =====================================================
   COUNT ADMINS (Optional helper)
   Used to prevent deleting the last admin
===================================================== */
export const countAdminsService = async () => {
  const result = await db
    .select({ count: sql<number>`count(*)` })
    .from(UsersTable)
    .where(sql`${UsersTable.role} = 'admin'`);

  return Number(result[0]?.count || 0);
};