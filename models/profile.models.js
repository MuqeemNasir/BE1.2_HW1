const mongoose = require('mongoose')

const profileSchema = new mongoose.Schema({
    fullName: {
        type: String,
        trim: true,
    },
    username: {
        type: String,
        trim: true,
        unique: true,
    },
    bio: {
        type: String,
        trim: true,
    },
    profilePicUrl: {
        type: String,
        trim: true,
    },
    followingCount: {
        type: Number,
        default: 0,
    },
    followerCount: {
        type: Number,
        default: 0,
    },
    companyName: {
        type: String,
        trim: true,
    },
    location: {
        type: String,
        trim: true,
    },
    portfolioUrl: {
        type: String,
        trim: true,
    },
}, {timestamps: true})

const User = mongoose.model('User', profileSchema)

module.exports = User