const bcrypt = require('bcrypt');

(async () => {
  const password = "Admin@123"; // the password you want
  const hashed = await bcrypt.hash(password, 10);
  console.log(hashed);
})();
