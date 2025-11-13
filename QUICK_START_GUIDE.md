# Quick Start Guide - Department-Based Timetable System

## 🎯 Quick Start (5 Minutes)

### Step 1: Login as Different Users to See Departments

**Admin Account:**
```
Email: admin@test.com
Password: password
Role: Admin
Department: N/A
```

**Student 1 (Computer Science):**
```
Email: student@test.com
Password: password
Role: Student
Department: Computer Science (d1)
```

**Student 2 (Electronics):**
```
Email: student2@test.com
Password: password
Role: Student
Department: Electronics & Communication (d2)
```

**Faculty 1 (Computer Science):**
```
Email: faculty@test.com
Password: password
Role: Faculty
Department: Computer Science (d1)
```

---

## 👨‍💼 Admin Features (3 Steps)

### Feature 1: Manage Departments

**Navigate to**: Admin Dashboard → "Manage Departments" button

**What you can do:**
- ➕ **Add new department**: Enter name and code, click "Add Department"
- 📋 **View departments**: See all departments in a list on the right
- 🗑️ **Delete department**: Click "Delete" button next to any department

**Example:**
```
Adding: Biotechnology (BT)
Input: Name = "Biotechnology", Code = "BT"
Result: New department appears in the list
```

---

### Feature 2: Manage Users with Department Assignment

**Navigate to**: Admin Dashboard → "Add New Student" → "Manage Users"

**When Adding/Editing Users:**
1. Fill in Name and Email
2. Select Role (Admin, Faculty, Student)
3. **NEW**: Select Department from dropdown
4. Click "Save"

**Example Workflow:**
```
Create User:
- Name: "Alice Johnson"
- Email: "alice@college.edu"
- Role: "Student"
- Department: "Computer Science" ← NEW FIELD
- Result: Student assigned to CS department
```

**View Users:**
- See department column showing which department each user belongs to
- Shows department name or "-" if not assigned

---

### Feature 3: Generate Department-Specific Timetables

**Navigate to**: Admin Dashboard → "Generate Timetable"

**How it works:**
1. Select a department from dropdown (e.g., "Computer Science")
2. Click "Auto-Generate Timetable"
3. System generates schedule for that department only
4. All classes shown have that department assigned

**Example:**
```
Step 1: Select "Computer Science" from dropdown
Step 2: Click "Auto-Generate Timetable"
Result: 
  - CS department classes appear in grid
  - EC department classes do NOT appear
  - All entries have department_id = 'd1'
```

**Switching Departments:**
```
Current: Viewing CS timetable
Action: Select "EC Engineering" from dropdown
Result: Table refreshes, now shows only EC classes
```

---

## 👨‍🎓 Student Features (2 Steps)

### Feature 1: View Your Department in Header

**Location**: Top of every page

**What you see:**
```
┌─────────────────────────────────────┐
│ Welcome John Hammond              X │
│ Student                            👤│
│ Computer Science           [Logout] │
└─────────────────────────────────────┘
     ↑
Department name displayed here
```

---

### Feature 2: View Department-Filtered Timetable

**Navigate to**: "My Timetable"

**What happens automatically:**
1. System fetches all timetable entries
2. Filters to show ONLY your department's classes
3. If you're in CS, you only see CS classes
4. Refreshes every 5 seconds to catch updates

**Example:**

**Student in CS Department sees:**
```
        Mon    Tue    Wed    Thu    Fri
09-10   CS301  -      CS303  -      CS301
        Alan   -      Alan   -      Alan
        Lab 202        Lab 202        Lab 202

10-11   -      CS302  -      CS304  -
        -      Alan   -      Ian    -
```

**Same timetable, Student in EC Department sees:**
```
        Mon    Tue    Wed    Thu    Fri
09-10   -      EC201  -      -      -
        -      Ian    -      -      -

10-11   EC202  -      EC203  -      -
        Ian    -      Ian    -      -
```

---

## 👨‍🏫 Faculty Features (1 Step)

### View Your Department

**Location**: Top of every page in Header

**What you see:**
```
┌────────────────────────────────────┐
│ Dr. Alan Grant                    X│
│ Faculty                           👤│
│ Computer Science         [Logout] │
└────────────────────────────────────┘
     ↑
Your department shown here
```

---

## 📊 Default Data in System

### Available Departments
| Code | Name | ID |
|------|------|-----|
| CS | Computer Science | d1 |
| EC | Electronics & Communication | d2 |
| ME | Mechanical Engineering | d3 |
| CE | Civil Engineering | d4 |

### Test Timetable
The system comes with sample classes:
- 6 timetable entries
- Split between CS (d1) and EC (d2) departments
- Distributed across Mon-Fri
- Time slots: 09:00-10:00, 10:00-11:00, 11:00-12:00, 13:00-14:00, 14:00-15:00

---

## ❓ FAQ

### Q: Why can't I see other departments' classes?
**A:** Students and faculty automatically see only their own department's content for security and clarity.

### Q: Can I change my department?
**A:** Currently, only admins can assign/change departments. Contact your admin to request a change.

### Q: Do I need to create departments before adding users?
**A:** The 4 default departments are pre-loaded. You can add more via "Manage Departments" if needed.

### Q: When I generate a timetable, which department gets it?
**A:** Whichever department you select in the dropdown before clicking "Auto-Generate."

### Q: If I delete a department, what happens to users?
**A:** Users lose their department assignment (it becomes NULL). Recreate the department or reassign manually.

### Q: How often does the timetable refresh for students?
**A:** Every 5 seconds automatically. Latest timetable always shown.

---

## 🔄 User Journey Examples

### Journey 1: Admin Creates Department & Assigns Users

```
Step 1: Login as admin@test.com
Step 2: Go to Manage Departments
Step 3: Add "Software Engineering" department
Step 4: Go to Manage Users
Step 5: Create new user
         - Name: Bob
         - Email: bob@college.edu
         - Role: Student
         - Department: Software Engineering
Step 6: Save
Result: Bob is now a student in Software Engineering
        When Bob logs in, he sees only Software Engineering classes
```

### Journey 2: Student Views Department-Specific Timetable

```
Step 1: Login as student@test.com (CS department)
Step 2: Go to My Timetable
Step 3: System automatically shows:
        - Only Computer Science classes
        - Department name "Computer Science" displayed
        - Auto-refreshes every 5 seconds
Step 4: See schedule for the week
Step 5: Log out or go to next view
Result: Confirmed viewing only your department's classes
```

### Journey 3: Admin Generates Department Timetable

```
Step 1: Login as admin@test.com
Step 2: Go to Manage Timetable
Step 3: Select "Electronics & Communication" from dropdown
Step 4: Click "Auto-Generate Timetable"
Step 5: View generated schedule
Step 6: EC department classes displayed in grid
Step 7: Only classes with department_id='d2' shown
Step 8: Can switch to another department via dropdown
Result: Department-specific scheduling works perfectly
```

---

## 🛠️ Component Location Reference

| Feature | Component | Location |
|---------|-----------|----------|
| Manage Departments | ManageDepartments.tsx | `features/admin/` |
| Manage Users | ManageUsers.tsx | `features/admin/` |
| Manage Timetable | ManageTimetable.tsx | `features/admin/` |
| Student Timetable | MyTimetable.tsx | `features/student/` |
| User Auth | useAuth.tsx | `hooks/` |
| Header Display | Header.tsx | `components/` |
| Department Service | departmentApiService | `services/mockApi.ts` |

---

## 📱 UI Elements Added

### 1. Department Dropdown (ManageUsers Form)
```
Department
[Select Department ▼]
  - Computer Science
  - Electronics & Communication
  - Mechanical Engineering
  - Civil Engineering
```

### 2. Department Column (Users Table)
```
Name    | Email           | Role    | Department
--------|-----------------|---------|--------------------
John    | john@test.com   | Student | Computer Science
Alice   | alice@test.com  | Faculty | Electronics & Communication
```

### 3. Department Selector (Manage Timetable)
```
┌─────────────────────────────────┐
│ Timetable Management            │
│                                 │
│ Department: [Select ▼]          │
│            [Auto-Generate ▼]    │
│                                 │
│ Department: ▼ All Departments   │
│   - Computer Science            │
│   - Electronics & Communication │
│   - Mechanical Engineering      │
│   - Civil Engineering           │
└─────────────────────────────────┘
```

### 4. Department in Header
```
┌────────────────────────────────────────┐
│ Page Title    [User Name]              │
│               Student                  │
│               Computer Science    👤   │
└────────────────────────────────────────┘
                ↑
        Department displayed here
```

---

## ✅ Testing Checklist

Run through these tests to verify everything works:

**Admin Testing:**
- [ ] Can create a new department
- [ ] Can see new department in list
- [ ] Can delete a department
- [ ] Can assign department to user when creating
- [ ] Can edit user's department
- [ ] Can see department in user table
- [ ] Can select department when generating timetable
- [ ] Generated timetable only shows selected department

**Student Testing (student@test.com):**
- [ ] Header shows "Computer Science" department
- [ ] My Timetable only shows CS classes (not EC)
- [ ] Timetable refreshes every 5 seconds
- [ ] Can see department name on page

**Faculty Testing (faculty@test.com):**
- [ ] Header shows "Computer Science" department
- [ ] Faculty dashboard loads correctly

---

## 🚀 Next: Backend Integration

When you're ready to integrate with real backend:

1. **Create backend endpoints:**
   - `GET /api/departments`
   - `POST /api/departments`
   - `PUT /api/departments/:id`
   - `DELETE /api/departments/:id`

2. **Update database schema:**
   - Add `department_id` to users table
   - Add `department_id` to timetable_entries table

3. **Update API calls:**
   - Replace mock calls in `services/mockApi.ts`
   - Use real API service (`apiService.ts`)

---

## 📞 Troubleshooting

**Issue: Department dropdown is empty**
- Check: Are departments loading? Check browser console
- Fix: Ensure `departmentApiService.getDepartments()` works

**Issue: Student sees all classes, not filtered**
- Check: Does student have `department_id` assigned?
- Fix: Go to Manage Users, assign department to student

**Issue: Timetable not showing**
- Check: Is timetable generated? Click "Auto-Generate"
- Fix: Select a department before generating

**Issue: Department name not showing in header**
- Check: Refresh page after login
- Wait: Async fetch takes moment

---

## 🎓 Learning Path

If you're new to the system, follow this:

1. **First**: Read DEPARTMENT_SYSTEM_GUIDE.md for full documentation
2. **Second**: Login as admin, explore each feature
3. **Third**: Login as student, see filtered timetable
4. **Fourth**: Read IMPLEMENTATION_SUMMARY.md for technical details
5. **Fifth**: Review component code to understand implementation

---

**Status**: ✅ Ready for Testing & Backend Integration
**Last Updated**: November 12, 2025
**Version**: 1.0 Complete
