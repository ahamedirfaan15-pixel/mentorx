# 🧹 MENTORIX CLEANUP PLAN

## Files to DELETE (Duplicates & Unused)

### **Root Directory - Duplicates to Remove:**

1. ❌ **`server.js`** (0 bytes, empty file)
   - **Reason:** Duplicate of `backend/server.js`
   - **Keep:** `backend/server.js` (10,505 bytes, functional)

---

## Files to KEEP (All Functional)

### **HTML Pages (12 files)** ✅
1. ✅ `index.html` - Landing page
2. ✅ `login.html` - User login
3. ✅ `signup.html` - User registration
4. ✅ `home.html` - Dashboard
5. ✅ `academy.html` - Course selection
6. ✅ `course.html` - Lesson listing
7. ✅ `lesson.html` - Individual lessons
8. ✅ `practice.html` - Practice problems
9. ✅ `challenges.html` - Code challenges
10. ✅ `ai-assistant.html` - AI chat
11. ✅ `leaderboard.html` - Rankings
12. ✅ `profile.html` - User profile

### **JavaScript Files (9 files)** ✅
1. ✅ `script.js` - Core functionality
2. ✅ `dashboard-ui.js` - Dashboard logic
3. ✅ `practice-ui-multilang.js` - Practice page
4. ✅ `problems-multilang.js` - Problem definitions
5. ✅ `course-data.js` - Academy content
6. ✅ `course-ui.js` - Course page logic
7. ✅ `lesson-ui.js` - Lesson viewer
8. ✅ `challenges-ui.js` - Challenges page
9. ✅ `profile-ui.js` - Profile page

### **CSS Files (2 files)** ✅
1. ✅ `style.css` - Main styles
2. ✅ `challenges-styles.css` - Challenge-specific styles

### **Documentation (4 files)** ✅
1. ✅ `ACADEMY_README.md` - Academy documentation
2. ✅ `CHALLENGES_README.md` - Challenges system docs
3. ✅ `MULTILANG_SETUP.md` - Multi-language setup
4. ✅ `WEBSITE_ANALYSIS.md` - Website analysis

### **Config Files (2 files)** ✅
1. ✅ `package.json` - Root dependencies
2. ✅ `package-lock.json` - Lock file

### **Backend Directory** ✅
All backend files are unique and functional:
- ✅ `server.js` - Main backend server
- ✅ `challenges-api.js` - Challenges API
- ✅ `database.js` - In-memory database
- ✅ `test-api.js` - API tests
- ✅ `test-execution.js` - Execution tests
- ✅ `test-java.js` - Java tests
- ✅ `.env` - Environment variables
- ✅ `.gitignore` - Git ignore
- ✅ `README.md` - Backend docs
- ✅ `package.json` - Backend dependencies
- ✅ `package-lock.json` - Lock file

---

## Summary

**Files to DELETE:** 1 file
- `server.js` (root) - Empty duplicate

**Files to KEEP:** 38 files
- 12 HTML pages
- 9 JavaScript files
- 2 CSS files
- 4 Documentation files
- 2 Config files
- 11 Backend files

**Total Clean Files:** 38 functional files

**Duplicates Found:** Only 1 (empty server.js in root)

---

## Cleanup Command

```bash
# Delete the duplicate empty server.js from root
Remove-Item "server.js"
```

---

## Final Clean Structure

```
/student portal/
├── index.html              ← Landing
├── login.html              ← Auth
├── signup.html             ← Auth
├── home.html               ← Dashboard
├── academy.html            ← Courses
├── course.html             ← Lessons
├── lesson.html             ← Viewer
├── practice.html           ← Practice
├── challenges.html         ← Challenges
├── ai-assistant.html       ← AI Chat
├── leaderboard.html        ← Rankings
├── profile.html            ← Profile
├── script.js               ← Core JS
├── dashboard-ui.js
├── practice-ui-multilang.js
├── problems-multilang.js
├── course-data.js
├── course-ui.js
├── lesson-ui.js
├── challenges-ui.js
├── profile-ui.js
├── style.css               ← Main CSS
├── challenges-styles.css
├── *.md                    ← Documentation
├── package.json
└── backend/                ← Backend folder
    ├── server.js           ← MAIN SERVER (KEEP THIS)
    ├── challenges-api.js
    ├── database.js
    ├── test-*.js
    ├── .env
    └── package.json
```

---

**Status:** ✅ Website is already very clean! Only 1 duplicate file found (empty).
