const mongoose = require("mongoose")
const bcrypt = require("bcryptjs")
const User = require("./models/User")
const config = require("./config")
require("dotenv").config()

// Sample users to seed
const users = [
  {
    name: "Super Admin",
    email: "superadmin@datavizpro.com",
    password: "superadmin123",
    role: "superadmin"
  },
  {
    name: "Admin User",
    email: "admin@datavizpro.com", 
    password: "admin123",
    role: "admin"
  },
  {
    name: "Manager User",
    email: "manager@datavizpro.com",
    password: "manager123", 
    role: "admin"
  },
  {
    name: "John Doe",
    email: "user@datavizpro.com",
    password: "user123",
    role: "user"
  },
  {
    name: "Jane Smith", 
    email: "jane@datavizpro.com",
    password: "jane123",
    role: "user"
  },
  {
    name: "Test Admin",
    email: "testadmin@example.com",
    password: "test123",
    role: "admin"
  }
]

const seedUsers = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(config.MONGODB_URI)
    console.log("✅ Connected to MongoDB")

    // Clear existing users (optional - comment out if you want to keep existing users)
    await User.deleteMany({})
    console.log("🗑️  Cleared existing users")

    // Create users
    console.log("👤 Creating users...")
    
    for (const userData of users) {
      try {
        // Check if user already exists
        const existingUser = await User.findOne({ email: userData.email })
        
        if (existingUser) {
          console.log(`⚠️  User ${userData.email} already exists, skipping...`)
          continue
        }

        // Create new user (password will be hashed automatically by the pre-save hook)
        const user = new User(userData)
        await user.save()
        
        console.log(`✅ Created user: ${userData.name} (${userData.email}) - Role: ${userData.role}`)
      } catch (error) {
        console.error(`❌ Error creating user ${userData.email}:`, error.message)
      }
    }

    console.log("\n🎉 Seed script completed successfully!")
    console.log("\n📋 Test Credentials:")
    console.log("===================")
    
    users.forEach(user => {
      console.log(`${user.role.toUpperCase()}: ${user.email} / ${user.password}`)
    })

    console.log("\n🌐 You can now login to the frontend at http://localhost:3000")
    
  } catch (error) {
    console.error("❌ Error in seed script:", error)
  } finally {
    // Close the connection
    await mongoose.connection.close()
    console.log("🔌 Database connection closed")
    process.exit(0)
  }
}

// Handle process termination
process.on('SIGINT', async () => {
  await mongoose.connection.close()
  process.exit(0)
})

// Run the seed script
if (require.main === module) {
  seedUsers()
}

module.exports = seedUsers
