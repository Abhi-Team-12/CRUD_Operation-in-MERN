const mogoose = require('mongoose');

const userSchema = new mogoose.Schema({
    name: String,
    email: String,
    phone: Number
});

const User = mogoose.model('users', userSchema);
module.exports = User;