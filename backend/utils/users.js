const fs = require('fs');
const path = require('path');
const usersPath = path.join(__dirname, '../users.json');

function readUsers() {
    return JSON.parse(fs.readFileSync(usersPath, 'utf8'));
}

function saveUsers(users) {
    console.log("Saving users to:", usersPath);

    fs.writeFileSync(usersPath, JSON.stringify(users, null, 4));
}

module.exports = { readUsers, saveUsers };
