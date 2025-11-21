const { Users } = require("../models");

async function insertUser({ firstName, lastName, email, tempPassword }) {
  const user = Users.build({
    firstName,
    lastName,
    email,
    tempPassword,
  });

  await user.save(); // inserts the record
  return user; // returns the inserted user
}

module.exports = {
  insertUser,
};
