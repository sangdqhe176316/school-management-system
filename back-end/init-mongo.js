// MongoDB initialization script with sample data
db = db.getSiblingDB('school_management');

// Create collections
db.createCollection('parents');
db.createCollection('students');
db.createCollection('classes');
db.createCollection('classregistrations');
db.createCollection('subscriptions');

// Sample Parents data
db.parents.insertMany([
  {
    name: "Nguyễn Văn A",
    phone: "0901234567",
    email: "nguyenvana@email.com",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "Trần Thị B",
    phone: "0909876543",
    email: "tranthib@email.com",
    createdAt: new Date(),
    updatedAt: new Date()
  }
]);

// Sample Students data
const parent1 = db.parents.findOne({ name: "Nguyễn Văn A" });
const parent2 = db.parents.findOne({ name: "Trần Thị B" });

db.students.insertMany([
  {
    name: "Nguyễn Văn C",
    dob: new Date("2010-05-15"),
    gender: "male",
    current_grade: "Grade 5",
    parent_id: parent1._id,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "Trần Thị D",
    dob: new Date("2011-08-20"),
    gender: "female",
    current_grade: "Grade 4",
    parent_id: parent2._id,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "Lê Văn E",
    dob: new Date("2009-12-10"),
    gender: "male",
    current_grade: "Grade 6",
    parent_id: parent1._id,
    createdAt: new Date(),
    updatedAt: new Date()
  }
]);

// Sample Classes data
db.classes.insertMany([
  {
    name: "Mathematics Advanced",
    subject: "Mathematics",
    day_of_week: "monday",
    time_slot: "9:00 AM - 10:30 AM",
    teacher_name: "Ms. Phương",
    max_students: 15,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "English Conversation",
    subject: "English",
    day_of_week: "tuesday",
    time_slot: "2:00 PM - 3:30 PM",
    teacher_name: "Mr. John",
    max_students: 12,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "Science Lab",
    subject: "Science",
    day_of_week: "wednesday",
    time_slot: "10:00 AM - 11:30 AM",
    teacher_name: "Dr. Minh",
    max_students: 20,
    createdAt: new Date(),
    updatedAt: new Date()
  }
]);

// Sample Subscriptions data
const student1 = db.students.findOne({ name: "Nguyễn Văn C" });
const student2 = db.students.findOne({ name: "Trần Thị D" });

db.subscriptions.insertMany([
  {
    student_id: student1._id,
    package_name: "Basic Package",
    start_date: new Date("2024-01-01"),
    end_date: new Date("2024-12-31"),
    total_sessions: 20,
    used_sessions: 5,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    student_id: student2._id,
    package_name: "Premium Package",
    start_date: new Date("2024-01-01"),
    end_date: new Date("2024-12-31"),
    total_sessions: 30,
    used_sessions: 8,
    createdAt: new Date(),
    updatedAt: new Date()
  }
]);

print("Database initialized with sample data successfully!");
print("Parents:", db.parents.countDocuments());
print("Students:", db.students.countDocuments());
print("Classes:", db.classes.countDocuments());
print("Subscriptions:", db.subscriptions.countDocuments()); 