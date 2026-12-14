import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import PublicLayout from './layouts/PublicLayout';
import Home from './pages/Home';
import About from './pages/About';
import Academics from './pages/Academics';
import Admissions from './pages/Admissions';
import { DepartmentList, DepartmentPage } from './pages/Departments';
import Placements from './pages/Placements';
import CampusLife from './pages/CampusLife';
import Contact from './pages/Contact';
import { Login, Register } from './pages/Auth';
import StudentLayout from './layouts/StudentLayout';
import StudentPages from './pages/student/StudentPages';
import AdminLayout from './layouts/AdminLayout';
import AdminPages from './pages/admin/AdminPages';

function Guard({ role, children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to={role === 'admin' ? '/admin/login' : '/login'} replace />;
  if (user.role !== role) return <Navigate to={user.role === 'admin' ? '/admin' : '/portal'} replace />;
  return children;
}
export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="academics" element={<Academics />} />
          <Route path="admissions" element={<Admissions />} />
          <Route path="departments" element={<DepartmentList />} />
          <Route path="departments/:slug" element={<DepartmentPage />} />
          <Route path="placements" element={<Placements />} />
          <Route path="campus-life" element={<CampusLife />} />
          <Route path="contact" element={<Contact />} />
          <Route path="login" element={<Login role="student" />} />
          <Route path="register" element={<Register />} />
          <Route path="admin/login" element={<Login role="admin" />} />
        </Route>
        <Route path="portal" element={<Guard role="student"><StudentLayout /></Guard>}>
          <Route index element={<StudentPages.Dashboard />} />
          <Route path="courses" element={<StudentPages.Courses />} />
          <Route path="grades" element={<StudentPages.Grades />} />
          <Route path="attendance" element={<StudentPages.Attendance />} />
          <Route path="timetable" element={<StudentPages.Timetable />} />
          <Route path="assignments" element={<StudentPages.Assignments />} />
          <Route path="profile" element={<StudentPages.Profile />} />
        </Route>
        <Route path="admin" element={<Guard role="admin"><AdminLayout /></Guard>}>
          <Route index element={<AdminPages.Overview />} />
          <Route path=":resource" element={<AdminPages.Manage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  );
}
