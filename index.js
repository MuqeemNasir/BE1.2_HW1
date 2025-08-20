const { initializeDatabase } = require('./db/db.connect')
const fs = require('fs')
const User = require('./models/profile.models')

initializeDatabase()

const jsonData = fs.readFileSync('profiles.json', 'utf-8')
const profilesData = JSON.parse(jsonData)

function seedData() {
    try{
        for(const profileData of profilesData){
            const newUser = new User({
                fullName: profileData.fullName,
                username: profileData.username,
                bio: profileData.bio,
                profilePicUrl: profileData.profilePicUrl,
                followerCount: profileData.followerCount,
                followingCount: profileData.followingCount,
                companyName: profileData.companyName,
                location: profileData.location,
                portfolioUrl: profileData.portfolioUrl,
            })
            // console.log(newProfile.fullName)
            newUser.save()
        }

    }catch(error){
        console.log("Error seeding the data", error)
    }
}

seedData()