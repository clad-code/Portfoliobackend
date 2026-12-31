
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Admin = require('./models/admin.model');
require('dotenv').config();

async function createAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const exists = await Admin.findOne({
      email: process.env.ADMIN_EMAIL
    });

    if (exists) {
      console.log('Admin already exists');
      return;
    }

    const hashedPassword = await bcrypt.hash(
      process.env.ADMIN_PASSWORD,
      12
    );

    await Admin.create({
      _id: new mongoose.Types.ObjectId(
        '6b3612ab3c182f0b9e19887f'
      ),
      name: 'Arnold Okelo Onyango',
      email: process.env.ADMIN_EMAIL,
      password: hashedPassword
    });

    console.log('Admin created successfully');

  } catch (error) {
    console.log(error.message);
  } finally {
    await mongoose.disconnect();
  }
}

createAdmin();
