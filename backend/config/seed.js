require('dotenv').config();
const mongoose = require('mongoose'), bcrypt = require('bcryptjs');
const M = require('../models');
const day = (n) => new Date(Date.now() + n * 864e5);
(async () => {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/campusconnect');
  await Promise.all(Object.values(M).map((m) => m.deleteMany({})));
  const hash = (p) => bcrypt.hash(p, 10);
  await M.User.create({ name: 'Administrator', email: process.env.ADMIN_EMAIL || 'admin@campusconnect.example', password: await hash(process.env.ADMIN_PASSWORD || 'Admin@12345'), role: 'admin' });
  const depts = await M.Department.insertMany([
    { name: 'Computer Engineering', slug: 'computer-engineering', head: 'Dr. A. Kulkarni' }, { name: 'Electronics & Telecommunication', slug: 'electronics', head: 'Dr. S. Joshi' },
    { name: 'Mechanical Engineering', slug: 'mechanical', head: 'Dr. R. Patil' }, { name: 'Information Technology', slug: 'information-technology', head: 'Dr. M. Deshmukh' }]);
  await M.Faculty.insertMany([
    { name: 'Dr. A. Kulkarni', designation: 'Professor & HOD', qualification: 'PhD Computer Science', email: 'kulkarni@campusconnect.example', department: depts[0]._id },
    { name: 'Prof. N. Sharma', designation: 'Assistant Professor', qualification: 'M.Tech', department: depts[0]._id },
    { name: 'Dr. S. Joshi', designation: 'Professor & HOD', qualification: 'PhD Electronics', department: depts[1]._id },
    { name: 'Dr. R. Patil', designation: 'Professor & HOD', qualification: 'PhD Mechanical', department: depts[2]._id },
    { name: 'Dr. M. Deshmukh', designation: 'Professor & HOD', qualification: 'PhD IT', department: depts[3]._id }]);
  const courses = await M.Course.insertMany([
    { name: 'B.Tech Computer Engineering', code: 'BT-CE', duration: '4 years', credits: 160, description: 'Core computing with AI and systems tracks.', department: depts[0]._id },
    { name: 'B.Tech Information Technology', code: 'BT-IT', duration: '4 years', credits: 160, description: 'Web, cloud and security focus.', department: depts[3]._id },
    { name: 'B.Tech Electronics & Telecom', code: 'BT-EN', duration: '4 years', credits: 160, description: 'Embedded, VLSI and communication.', department: depts[1]._id },
    { name: 'B.Tech Mechanical Engineering', code: 'BT-ME', duration: '4 years', credits: 160, description: 'Design, thermal and manufacturing.', department: depts[2]._id }]);
  const completedCourses = await M.Course.insertMany([
    { name: 'Engineering Mathematics I', code: 'CE101', credits: 4, description: 'Calculus, matrices and differential equations.', department: depts[0]._id, year: 1 },
    { name: 'Programming Fundamentals', code: 'CE102', credits: 4, description: 'Programming concepts and C language.', department: depts[0]._id, year: 1 },
    { name: 'Engineering Physics', code: 'CE103', credits: 3, description: 'Applied physics for engineering.', department: depts[0]._id, year: 1 },
    { name: 'Engineering Mathematics II', code: 'CE104', credits: 4, description: 'Vector calculus and numerical methods.', department: depts[0]._id, year: 1 },
    { name: 'Data Structures', code: 'CE201', credits: 4, description: 'Arrays, stacks, queues, trees and graphs.', department: depts[0]._id, year: 2 },
    { name: 'Digital Logic Design', code: 'CE202', credits: 4, description: 'Boolean algebra and combinational circuits.', department: depts[0]._id, year: 2 },
    { name: 'Database Management Systems', code: 'CE203', credits: 4, description: 'Database design, SQL and transactions.', department: depts[0]._id, year: 2 },
    { name: 'Computer Organization', code: 'CE204', credits: 4, description: 'Processor architecture and memory systems.', department: depts[0]._id, year: 2 }]);
  await M.Announcement.insertMany([{ title: 'Welcome to the new academic session', body: 'Orientation begins next week.', date: day(-2) }, { title: 'Library timings extended during exams', body: 'Open until 10 PM.', date: day(-5) }, { title: 'Portal maintenance on Sunday', body: 'Brief downtime expected.', date: day(-8) }]);
  await M.Event.insertMany([{ title: 'Annual Technical Festival', date: day(14), location: 'Main Auditorium', description: 'Competitions, talks and demos.' }, { title: 'Industry Workshop on Cloud', date: day(7), location: 'Seminar Hall', description: 'Hands-on session.' }, { title: 'Sports Day', date: day(30), location: 'Sports Complex', description: 'Inter-department tournaments.' }]);
  await M.Placement.insertMany([{ company: 'Infosys', role: 'Systems Engineer', type: 'Full-time', package: '₹4.5 LPA', deadline: day(20) }, { company: 'TCS', role: 'Software Developer', type: 'Full-time', package: '₹5 LPA', deadline: day(25) }, { company: 'Bosch', role: 'Engineering Intern', type: 'Internship', package: '₹20,000/month', deadline: day(15) }]);
  await M.CollegeKnowledgeBase.insertMany([
    { title: 'Admission process', category: 'admissions', content: 'Admission steps: check eligibility, create a student account, fill the application, document verification, fee payment.', link: '/admissions' },
    { title: 'Eligibility', category: 'admissions', content: 'Engineering programs require 10+2 with Physics, Chemistry and Mathematics and a valid entrance exam score. Diploma holders may apply for lateral entry.', link: '/admissions' },
    { title: 'Programs offered', category: 'courses', content: 'B.Tech programs: Computer Engineering, Information Technology, Electronics & Telecommunication, Mechanical Engineering (4 years each).', link: '/academics' },
    { title: 'Departments', category: 'courses', content: 'Departments: Computer Engineering, Electronics & Telecommunication, Mechanical Engineering, Information Technology.', link: '/departments' },
    { title: 'Placements', category: 'placements', content: 'Recruiters include Infosys, TCS, Wipro, Accenture, Capgemini, Cognizant, L&T and Bosch. Current openings are listed on the Placements page.', link: '/placements' },
    { title: 'Facilities', category: 'facilities', content: 'Campus facilities include a central library, computer labs, sports complex and hostels.', link: '/campus-life' },
    { title: 'Contact', category: 'contact', content: 'Email: info@campusconnect.example. Location: Pune, Maharashtra, India. Use the contact form on the Contact page.', link: '/contact' }]);
  const u = await M.User.create({ name: 'SHRADHA TIKODE', email: 'student@campusconnect.example', password: await hash('Student@123'), role: 'student' });
  const st = await M.Student.create({ user: u._id, rollNo: '19', registrationNo: '12411767', department: 'Computer Engineering', year: 2, division: 'CSE-L', classTeacher: 'MANISHA ANKUSH RAKATE', academicYear: '2025-26', courses: completedCourses.map((course) => course._id) });
  await M.Attendance.insertMany([
    { student: st._id, subject: 'Engineering Mathematics I', attended: 44, total: 48, year: 1, semester: 1 },
    { student: st._id, subject: 'Programming Fundamentals', attended: 42, total: 46, year: 1, semester: 1 },
    { student: st._id, subject: 'Engineering Physics', attended: 38, total: 44, year: 1, semester: 2 },
    { student: st._id, subject: 'Engineering Mathematics II', attended: 43, total: 48, year: 1, semester: 2 },
    { student: st._id, subject: 'Data Structures', attended: 24, total: 26, year: 2, semester: 1 },
    { student: st._id, subject: 'Digital Logic Design', attended: 22, total: 26, year: 2, semester: 1 },
    { student: st._id, subject: 'DS - II', courseCode: 'CS2308', teacher: 'DR. RAKHI JAYKUMAR BHARDWAJ', classType: 'Theory', attended: 12, total: 30, year: 2, semester: 2 },
    { student: st._id, subject: 'DS - II', courseCode: 'CS2308', teacher: 'DR. RAKHI JAYKUMAR BHARDWAJ', classType: 'Lab-3', attended: 10, total: 14, year: 2, semester: 2 },
    { student: st._id, subject: 'TOC', courseCode: 'CS2309', teacher: 'DR. PUSHKAR SHRIPAD JOGLEKAR', classType: 'Theory', attended: 23, total: 30, year: 2, semester: 2 },
    { student: st._id, subject: 'OS', courseCode: 'CS2310', teacher: 'MANISHA ANKUSH RAKATE', classType: 'Theory', attended: 15, total: 28, year: 2, semester: 2 },
    { student: st._id, subject: 'OS', courseCode: 'CS2310', teacher: 'DR. SHAILAJA NILESH UKE', classType: 'Lab-3', attended: 10, total: 14, year: 2, semester: 2 },
    { student: st._id, subject: 'SE', courseCode: 'CS2311', teacher: 'MR. GOPAL BALASAHEB DESHMUKH', classType: 'Theory', attended: 22, total: 28, year: 2, semester: 2 },
    { student: st._id, subject: 'SE', courseCode: 'CS2311', teacher: 'DR. DISHA SUSHANT WANSHDE', classType: 'Lab-3', attended: 12, total: 14, year: 2, semester: 2 },
    { student: st._id, subject: 'SAD', courseCode: 'CS2312', teacher: 'MR. RAHUL VARDHAMAN DAGADE', classType: 'Lab-3', attended: 9, total: 14, year: 2, semester: 2 },
    { student: st._id, subject: 'DT-2', courseCode: 'CS2313', teacher: 'DR. SHAILAJA NILESH UKE', classType: 'Tutorial-3', attended: 6, total: 14, year: 2, semester: 2 },
    { student: st._id, subject: 'FCTC-2', courseCode: 'HS2003', teacher: 'DR. AMRUTA VIKAS PATIL', classType: 'Theory-HS2003_FCTC', attended: 10, total: 29, year: 2, semester: 2 },
    { student: st._id, subject: 'RAAD-4', courseCode: 'HS2004', teacher: 'DR. SONALI MALLINATH ANTAD', classType: 'Theory', attended: 5, total: 14, year: 2, semester: 2 },
    { student: st._id, subject: 'IOT', courseCode: 'MM0703', teacher: 'MS. JYOTI HINDURAO YADAV', classType: 'Theory-MM0703_IOT', attended: 18, total: 30, year: 2, semester: 2 },
    { student: st._id, subject: 'IOT', courseCode: 'MM0703', teacher: 'DR. KAUSHALYA VAIBHAV THORATE', classType: 'Tutorial-MM0703_IOT', attended: 5, total: 14, year: 2, semester: 2 }]);
  await M.Result.insertMany([
    { student: st._id, subject: 'Engineering Mathematics I', exam: 'Year 1 - Semester I', marks: 86, maxMarks: 100, grade: 'A', year: 1 },
    { student: st._id, subject: 'Programming Fundamentals', exam: 'Year 1 - Semester I', marks: 78, maxMarks: 100, grade: 'B+', year: 1 },
    { student: st._id, subject: 'Engineering Physics', exam: 'Year 1 - Semester II', marks: 84, maxMarks: 100, grade: 'A', year: 1 },
    { student: st._id, subject: 'Engineering Mathematics II', exam: 'Year 1 - Semester II', marks: 75, maxMarks: 100, grade: 'B+', year: 1 },
    { student: st._id, subject: 'Data Structures', exam: 'Year 2 - Semester I', marks: 82, maxMarks: 100, grade: 'A', year: 2 },
    { student: st._id, subject: 'Digital Logic Design', exam: 'Year 2 - Semester I', marks: 73, maxMarks: 100, grade: 'B+', year: 2 },
    { student: st._id, subject: 'Database Management Systems', exam: 'Year 2 - Semester II', marks: 88, maxMarks: 100, grade: 'A+', year: 2 },
    { student: st._id, subject: 'Computer Organization', exam: 'Year 2 - Semester II', marks: 79, maxMarks: 100, grade: 'B+', year: 2 }]);
  await M.Assignment.insertMany([{ title: 'DSA Assignment 3', subject: 'Data Structures', description: 'Trees and graphs', dueDate: day(5) }, { title: 'DBMS Mini Project', subject: 'Databases', description: 'ER diagram and SQL', dueDate: day(12) }]);
  const timetable = [];
  const schedules = {
    1: [['Engineering Mathematics I', 'Room 101', 'Dr. Kulkarni'], ['Programming Fundamentals', 'ICT Lab', 'Prof. Sharma'], ['Engineering Physics', 'Physics Lab', 'Dr. Joshi']],
    2: [['Data Structures', 'Room 102', 'Prof. Sharma'], ['Operating Systems', 'ICT Lab', 'Dr. Kulkarni'], ['Databases', 'Hall A', 'Prof. Sharma']]
  };
  const times = ['8:00am - 8:40am', '9:20am - 10:00am', '2:00pm - 2:40pm'];
  for (const year of [1, 2]) {
    for (const day of ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']) {
      times.forEach((time, i) => {
        const [subject, venue, lecturer] = schedules[year][i];
        timetable.push({ year, department: 'Computer Engineering', day, time, subject, venue, lecturer });
      });
    }
  }
  const year3Classes = [
    ['Tue', '10:00 - 11:00', 'CS3227 - Design Thinking', 'Tutorial - Room 1411', 'AMM'],
    ['Wed', '10:00 - 11:00', 'BCS3221A - Web Technologies', 'Theory - Room 1328', 'AMM'],
    ['Wed', '11:00 - 12:00', 'CS3213 - Computer Networks', 'Theory - Room 1328', 'SRS'],
    ['Wed', '13:00 - 14:00', 'BMM0701E - Data Science', 'Tutorial - Room 1329', 'KNV'],
    ['Thu', '09:00 - 10:00', 'CS3212 - Design & Analysis of Algorithms', 'Theory - Room 1411', 'PLM'],
    ['Thu', '10:00 - 11:00', 'BCS3221A - Web Technologies', 'Theory - Room 1411', 'AMM'],
    ['Thu', '11:00 - 12:00', 'BCS3221A - Web Technologies', 'Theory - Room 1411', 'AMM'],
    ['Thu', '13:00 - 14:00', 'BMM0701E - Data Science', 'Theory - Room 1413', 'TSP'],
    ['Fri', '08:00 - 09:00', 'BCS3221A - Web Technologies', 'Lab - Room 1309', 'AMM'],
    ['Fri', '09:00 - 10:00', 'BCS3221A - Web Technologies', 'Lab - Room 1309', 'AMM'],
    ['Fri', '10:00 - 11:00', 'CS3213 - Computer Networks', 'Theory - Room 1324', 'SRS'],
    ['Fri', '11:00 - 12:00', 'CS3212 - Design & Analysis of Algorithms', 'Theory - Room 1324', 'PLM'],
    ['Fri', '12:00 - 13:00', 'BMM0701E - Data Science', 'Theory - Room 1328', 'TSP'],
    ['Fri', '13:00 - 14:00', 'CS3212 - Design & Analysis of Algorithms', 'Lab - Room 1326', 'PLM'],
    ['Sat', '09:00 - 10:00', 'CS3213 - Computer Networks', 'Lab - Room 1307', 'RBK'],
    ['Sat', '10:00 - 11:00', 'CS3213 - Computer Networks', 'Lab - Room 1307', 'RBK'],
    ['Sat', '11:00 - 12:00', 'CS3212 - Design & Analysis of Algorithms', 'Theory - Room 1328', 'PLM'],
    ['Sat', '12:00 - 13:00', 'BMM0701E - Data Science', 'Theory - Room 1328', 'TSP'],
    ['Sat', '13:00 - 14:00', 'CS3212 - Design & Analysis of Algorithms', 'Lab - Room 1326', 'PLM'],
    ['Sat', '14:00 - 15:00', 'CS3212 - Design & Analysis of Algorithms', 'Lab - Room 1326', 'PLM']
  ];
  timetable.push(...year3Classes.map(([day, time, subject, venue, lecturer]) => ({
    year: 3, department: 'Computer Engineering', day, time, subject, venue, lecturer
  })));
  await M.Timetable.insertMany(timetable);
  console.log('Seeded. Admin:', process.env.ADMIN_EMAIL || 'admin@campusconnect.example', '| Student: student@campusconnect.example / Student@123');
  await mongoose.disconnect();
})().catch((e) => { console.error(e); process.exit(1); });
