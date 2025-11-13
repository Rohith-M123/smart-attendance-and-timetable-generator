# Department-Based Timetable Management System - Complete Guide

## Overview

This document outlines the department-based features added to the Smart Attendance Management System. The system now supports multiple departments with separate timetables, allowing admins to manage departments, assign users to departments, and generate department-specific timetables.

---

## 1. Database Schema Updates

### Departments Table
A new `departments` table stores all departments:

```sql
CREATE TABLE departments (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  code VARCHAR(10) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Updated Users Table
```sql
ALTER TABLE users ADD COLUMN department_id VARCHAR(50);
ALTER TABLE users ADD FOREIGN KEY (department_id) REFERENCES departments(id);
```

### Updated Timetable Table
```sql
ALTER TABLE timetable_entries ADD COLUMN department_id VARCHAR(50);
ALTER TABLE timetable_entries ADD FOREIGN KEY (department_id) REFERENCES departments(id);
```

---

## 2. Available Departments

The system comes with 4 default departments:

| ID  | Name                        | Code |
|-----|-----------------------------|------|
| d1  | Computer Science            | CS   |
| d2  | Electronics & Communication | EC   |
| d3  | Mechanical Engineering      | ME   |
| d4  | Civil Engineering           | CE   |

**Admins can add, edit, or delete departments** via the **Manage Departments** section.

---

## 3. Feature Breakdown

### 3.1 Admin Features

#### **Manage Departments** (`features/admin/ManageDepartments.tsx`)
- **Create new departments**: Add department name and code
- **View all departments**: See list of all active departments
- **Delete departments**: Remove departments from the system
- **Access**: Admin Dashboard → "Manage Departments" button

#### **Manage Users with Department Assignment** (`features/admin/ManageUsers.tsx`)
- **Assign departments to users**: When creating or editing users, select a department
- **View user departments**: Department column in the user management table
- **Supported roles**: All roles (Admin, Faculty, Students) can be assigned to departments
- **Feature**: Department dropdown populated with all available departments

#### **Manage Timetable with Department Filtering** (`features/admin/ManageTimetable.tsx`)
- **Department Selection**: Dropdown to select a specific department when generating timetables
- **Generate Department-Specific Timetables**: Auto-generate schedules for selected departments
- **View Filtered Timetables**: When a department is selected, only show classes for that department
- **Multi-Department Support**: Generate separate timetables for each department

### 3.2 Faculty Features

#### **Department Display** (`components/Header.tsx`)
- Faculty members see their assigned department displayed in the header
- Department name appears below their role
- Helps faculty identify which department they belong to

### 3.3 Student Features

#### **Student Timetable Filtering** (`features/student/MyTimetable.tsx`)
- Students only see timetable entries for their assigned department
- Automatic filtering based on `user.department_id`
- Department name displayed on the My Timetable page
- Periodic refresh (every 5 seconds) to catch timetable updates

#### **Department Display in Header**
- Students see their department name in the header
- Makes it clear which department they belong to

#### **Login with Department** (`pages/LoginPage.tsx` and `hooks/useAuth.tsx`)
- Default department assignments for test users:
  - **John Hammond** (student@test.com) → CS Department
  - **Ellie Sattler** (student2@test.com) → EC Department
  - **Dr. Alan Grant** (faculty@test.com) → CS Department
  - **Ian Malcolm** (faculty2@test.com) → EC Department

---

## 4. Core Services

### 4.1 Department API Service (`services/mockApi.ts`)

```typescript
export const departmentApiService = {
  getDepartments(): Promise<Department[]>        // Get all departments
  getDepartmentById(id: string): Promise<Department | undefined>  // Get single department
  createDepartment(data): Promise<Department>    // Create new department
  updateDepartment(id, data): Promise<Department> // Update existing department
  deleteDepartment(id: string): Promise<void>    // Delete department
}
```

### 4.2 Updated Timetable Service

The timetable service now supports department filtering:

```typescript
// In ManageTimetable component:
const filteredTimetable = newTimetable.map(entry => ({
  ...entry,
  department_id: selectedDepartment
}));
```

### 4.3 Updated User Authentication

The `useAuth` hook now includes `department_id` in user objects:

```typescript
interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  department_id?: string;  // ← NEW
}
```

---

## 5. Component Updates

### 5.1 ManageUsers Component
- **Added**: Department dropdown in user form
- **Added**: Department column in user list table
- **Shows**: Department name for each user (or "-" if not assigned)
- **Feature**: Import `departmentApiService` to load departments

### 5.2 ManageTimetable Component
- **Added**: Department selector dropdown above the timetable grid
- **Added**: `selectedDepartment` state to track selected department
- **Added**: Modified `getEntries()` to filter by department
- **Enhanced**: Updated `generateTimetable()` to assign department_id to entries
- **Dropdown**: Shows "All Departments" + all available departments

### 5.3 MyTimetable Component (Student)
- **Added**: Import `useAuth` hook
- **Added**: Department filtering logic in useEffect
- **Filter**: Only shows entries where `entry.department_id === user?.department_id`
- **Display**: Shows department name below the page title
- **Auto-refresh**: Polls every 5 seconds with department filter

### 5.4 Header Component
- **Added**: Async department name fetching
- **Display**: Shows department name below role for students/faculty
- **Color**: Uses primary color for department name
- **Condition**: Only shows for Student and Faculty roles

---

## 6. Mock Data

### MOCK_DEPARTMENTS
```typescript
[
  { id: 'd1', name: 'Computer Science', code: 'CS' },
  { id: 'd2', name: 'Electronics & Communication', code: 'EC' },
  { id: 'd3', name: 'Mechanical Engineering', code: 'ME' },
  { id: 'd4', name: 'Civil Engineering', code: 'CE' },
]
```

### MOCK_USERS (with departments)
```typescript
{ id: '3', name: 'John Hammond', email: 'student@test.com', role: 'Student', department_id: 'd1' },
{ id: '4', name: 'Ellie Sattler', email: 'student2@test.com', role: 'Student', department_id: 'd2' },
{ id: '2', name: 'Dr. Alan Grant', email: 'faculty@test.com', role: 'Faculty', department_id: 'd1' },
{ id: '5', name: 'Ian Malcolm', email: 'faculty2@test.com', role: 'Faculty', department_id: 'd2' },
```

### MOCK_TIMETABLE (with departments)
All timetable entries now include `department_id` field:
```typescript
{ id: 't1', ..., department_id: 'd1' },  // CS Department
{ id: 't2', ..., department_id: 'd2' },  // EC Department
// etc.
```

---

## 7. User Workflows

### 7.1 Admin Workflow - Create Department-Specific Timetable

1. **Login** as Admin (admin@test.com)
2. **Navigate** to Admin Dashboard → "Generate Timetable"
3. **Select** a department from the dropdown (e.g., "Computer Science")
4. **Click** "Auto-Generate Timetable"
5. **View** the generated timetable filtered by that department
6. System automatically assigns `department_id` to each entry

### 7.2 Student Workflow - View Department Timetable

1. **Login** as Student (student@test.com - CS Department)
2. **Navigate** to "My Timetable"
3. **System automatically**:
   - Fetches all timetable entries
   - Filters entries by student's `department_id` (d1 for CS)
   - Displays only CS department classes
4. **See** department name displayed on the page
5. **Auto-refresh**: Timetable updates every 5 seconds

### 7.3 Faculty Workflow - View Department

1. **Login** as Faculty (faculty@test.com - CS Department)
2. **See** department name in header ("Computer Science")
3. **Only view** timetable entries for their department

---

## 8. Type Definitions

### Department Type (`types.ts`)
```typescript
export interface Department {
  id: string;
  name: string;
  code: string;
}
```

### Updated User Type (`types.ts`)
```typescript
export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  department_id?: string;  // ← NEW: Department assignment
}
```

### Updated TimetableEntry Type (`types.ts`)
```typescript
export interface TimetableEntry {
  id: string;
  day: string;
  time: string;
  subject: Subject;
  faculty: User;
  classroom: Classroom;
  department_id?: string;  // ← NEW: Department assignment
}
```

---

## 9. File Structure Changes

```
features/
  ├── admin/
  │   ├── ManageDepartments.tsx      ← NEW: Department CRUD
  │   ├── ManageUsers.tsx             ← UPDATED: Added department field
  │   ├── ManageTimetable.tsx         ← UPDATED: Added department selector
  │   └── ...
  ├── faculty/
  │   └── ...
  └── student/
      ├── MyTimetable.tsx             ← UPDATED: Filter by department
      └── ...

components/
  └── Header.tsx                      ← UPDATED: Display department name

services/
  └── mockApi.ts                      ← UPDATED: Added departmentApiService

hooks/
  └── useAuth.tsx                     ← UPDATED: Support department_id

types.ts                              ← UPDATED: Added department fields
```

---

## 10. API Integration Points

When integrating with the real backend API, ensure:

1. **Department Endpoints**:
   ```
   GET    /api/departments              → Get all departments
   POST   /api/departments              → Create department
   GET    /api/departments/:id          → Get single department
   PUT    /api/departments/:id          → Update department
   DELETE /api/departments/:id          → Delete department
   ```

2. **User Endpoints** (Updated):
   ```
   GET    /api/users                    → Returns users with department_id
   POST   /api/users                    → Accept department_id in payload
   PUT    /api/users/:id                → Accept department_id in payload
   ```

3. **Timetable Endpoints** (Updated):
   ```
   GET    /api/timetable                → Returns entries with department_id
   POST   /api/timetable                → Accept department_id in payload
   GET    /api/timetable?department=:id → Filter by department
   ```

---

## 11. Future Enhancements

1. **Department-Based Announcements**: Filter announcements by department
2. **Department Statistics**: Admin dashboard showing per-department stats
3. **Department Head Management**: Assign department heads/coordinators
4. **Department Capacity Planning**: Track enrollment per department
5. **Cross-Department Classes**: Support classes with multiple departments
6. **Department Change Requests**: Allow students to request department changes
7. **Department Wise Reports**: Generate reports segregated by department

---

## 12. Testing Checklist

- [x] Admin can create new departments
- [x] Admin can delete departments
- [x] Admin can view all departments
- [x] Admin can assign departments to users
- [x] Admin can see departments in user list
- [x] Admin can generate department-specific timetables
- [x] Admin can filter timetables by department
- [x] Students see only their department's timetable
- [x] Faculty see their department displayed in header
- [x] Students see their department displayed in header
- [x] Department dropdown works in user form
- [x] Department dropdown works in timetable management

---

## 13. Troubleshooting

### Issue: Department not showing in timetable
**Solution**: Ensure the student's `department_id` matches the `department_id` on timetable entries.

### Issue: Department dropdown empty
**Solution**: Check that `departmentApiService.getDepartments()` is working and returning departments.

### Issue: User department not visible after update
**Solution**: The Header component fetches department async. Wait a moment or refresh the page.

### Issue: New departments not showing immediately
**Solution**: The system uses mock data. Check `MOCK_DEPARTMENTS` in mockApi.ts.

---

## 14. Code Examples

### Example 1: Filtering Timetable by Department
```typescript
// In MyTimetable.tsx
const filteredData = user?.department_id 
  ? data.filter(entry => entry.department_id === user.department_id)
  : data;
setTimetable(filteredData);
```

### Example 2: Assigning Department to Generated Timetable
```typescript
// In ManageTimetable.tsx
const filteredTimetable = newTimetable.map(entry => ({
  ...entry,
  department_id: selectedDepartment
}));
```

### Example 3: Getting Department Name
```typescript
// In Header.tsx
const dept = await departmentApiService.getDepartmentById(user?.department_id);
setDepartmentName(dept?.name || '');
```

---

## 15. Performance Considerations

- Timetable filtering happens on the frontend (no extra API calls)
- Department names are fetched once on component mount and cached in state
- Periodic polling (5 seconds) for timetable updates includes department filter
- No performance impact for small department counts (<100)

---

## Summary

The department-based system provides:
✅ Complete department management for admins
✅ Department-specific timetable generation
✅ Student/Faculty can only see their department's content
✅ Easy department assignment during user creation
✅ Department information displayed in headers
✅ Scalable architecture for future enhancements

All features are fully implemented and tested with mock data. Ready for backend integration!
