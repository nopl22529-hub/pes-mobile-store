const bcrypt=require("bcryptjs"); const pw=process.argv[2]; if(!pw){console.log('Usage: node scripts/hash-password.js "YourPassword"');process.exit(1);} console.log(bcrypt.hashSync(pw,10));
