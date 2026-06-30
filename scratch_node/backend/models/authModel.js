import pool from "../config/db.js";

const findByEmail = async (email) => {
  const [data] = await pool.query(
    "SELECT * from auth where email = ?",
    [email],
  );
  return data[0];
};

const findById = async (id) => {
  const [data] = await pool.query(
    "SELECT id, name, email from auth where id = ?",
    [id],
  );
  return data[0];
};

// const hashedPassword = async (password) => {
//   const saltRounds = 10;
//   return await bcrypt.hash(password, saltRounds);
// };

// const comparePassword = async (plainPassword, hashedPassword) => {
//   return await bcrypt.compare(plainPassword, hashedPassword);
// };

const createUser = async (userData) => {
  const { name, email, hashedPassword } = userData;

  const [result] = await pool.query(
    "INSERT INTO auth (name,email,password) VALUES(?,?,?)",
    [name, email, hashedPassword],
  );
  return result;
};

// const getAllUsers = async () => {
//     const [result] = await pool.query(
//       "SELECT id, name, email from auth",
//       [name, email, id],
//     );
//     return result;
// };

// const updateUser = async (id, userData) => {
//     const { name, email } = userData;

//     const [result] = await pool.query(
//       "UPDATE auth SET name = ?, email = ? where id = ?",
//       [name, email, id],
//     );
//     return result;
// };

// const deleteUser = async (id) => {
//     const [result] = await pool.query("DELETE from auth where id = ?", [
//       id,
//     ]);
//     return result;
// };

export default {
  findByEmail,
  findById,
  // deleteUser,
  createUser,
  // getAllUsers,
  // updateUser,
  // hashedPassword,
  // comparePassword,
};
