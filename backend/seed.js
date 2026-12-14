const mongoose = require('mongoose');
const User = require('./models/User');
const Category = require('./models/Category');
const Role = require('./models/Role');
const ServiceRequest = require('./models/ServiceRequest');

// Creates the Admin account and the request categories (students register through the API)
async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  await Promise.all([
    User.deleteMany(),
    Category.deleteMany(),
    Role.deleteMany(),
    ServiceRequest.deleteMany(),
  ]);

  await User.create({ name: 'Service Admin', email: 'admin@campus.edu', password: 'admin123', role: 'Admin' });

  await Category.create([
    { name: 'Classroom/Equipment' },
    { name: 'IT Support' },
    { name: 'Maintenance' },
    { name: 'Transport' },
    { name: 'Library' },
    { name: 'Lost & Found' },
    { name: 'Facility' },
  ]);

  console.log('Database seeded: admin@campus.edu / admin123');
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
