// Centralized data management for student portal
class StudentDataService {
  constructor() {
    this.initializeData();
  }

  initializeData() {
    if (!localStorage.getItem('studentData_initialized')) {
      this.setDefaultData();
      localStorage.setItem('studentData_initialized', 'true');
    }
  }

  setDefaultData() {
    const subjects = [
      { 
        id: 1, name: 'Mathematics', code: 'MATH101', faculty: 'Prof. Smith',
        credits: 4, totalClasses: 45, attendedClasses: 35
      },
      { 
        id: 2, name: 'Physics', code: 'PHY101', faculty: 'Dr. Johnson',
        credits: 3, totalClasses: 40, attendedClasses: 37
      },
      { 
        id: 3, name: 'Chemistry', code: 'CHEM101', faculty: 'Dr. Brown',
        credits: 3, totalClasses: 42, attendedClasses: 37
      },
      { 
        id: 4, name: 'Computer Science', code: 'CS101', faculty: 'Prof. Davis',
        credits: 4, totalClasses: 38, attendedClasses: 36
      },
      { 
        id: 5, name: 'English', code: 'ENG101', faculty: 'Prof. Wilson',
        credits: 2, totalClasses: 30, attendedClasses: 25
      }
    ];
    
    localStorage.setItem('student_subjects', JSON.stringify(subjects));

    const performance = {
      Mathematics: { score: 78, grade: 'B+', syllabus: 60 },
      Physics: { score: 88, grade: 'A', syllabus: 80 },
      Chemistry: { score: 80, grade: 'A-', syllabus: 40 },
      'Computer Science': { score: 85, grade: 'A', syllabus: 100 },
      English: { score: 75, grade: 'B', syllabus: 70 }
    };
    
    localStorage.setItem('student_performance', JSON.stringify(performance));
  }

  getSubjects() {
    const subjects = JSON.parse(localStorage.getItem('student_subjects') || '[]');
    const performance = JSON.parse(localStorage.getItem('student_performance') || '{}');
    
    return subjects.map(subject => ({
      ...subject,
      attendance: Math.round((subject.attendedClasses / subject.totalClasses) * 100),
      ...performance[subject.name]
    }));
  }

  getOverallAttendance() {
    const subjects = this.getSubjects();
    const totalClasses = subjects.reduce((sum, s) => sum + s.totalClasses, 0);
    const attendedClasses = subjects.reduce((sum, s) => sum + s.attendedClasses, 0);
    return totalClasses > 0 ? Math.round((attendedClasses / totalClasses) * 100) : 0;
  }

  getOverallPerformance() {
    const subjects = this.getSubjects();
    const totalScore = subjects.reduce((sum, s) => sum + (s.score || 0), 0);
    return subjects.length > 0 ? Math.round(totalScore / subjects.length) : 0;
  }

  getStudentStats() {
    const subjects = this.getSubjects();
    const assignments = JSON.parse(localStorage.getItem('teacherAssignments') || '[]')
      .filter(a => a.section === 'A');
    const submissions = JSON.parse(localStorage.getItem('assignmentSubmissions') || '[]');
    
    return {
      overallAttendance: this.getOverallAttendance(),
      overallScore: this.getOverallPerformance(),
      totalSubjects: subjects.length,
      pendingAssignments: assignments.filter(a => {
        const submitted = submissions.find(s => s.assignmentId === a.id && s.studentEmail === 'student@test.com');
        return !submitted && new Date(a.dueDate) > new Date();
      }).length,
      submittedAssignments: submissions.filter(s => s.studentEmail === 'student@test.com').length,
      lowAttendanceSubjects: subjects.filter(s => s.attendance < 75).length
    };
  }

  // Update subject attendance when marking attendance
  updateAttendanceFromDaily(userId) {
    const attendanceData = JSON.parse(localStorage.getItem(`attendance_${userId}`) || '[]');
    const subjects = JSON.parse(localStorage.getItem('student_subjects') || '[]');
    
    if (attendanceData.length === 0 || subjects.length === 0) return;
    
    // Calculate total attended classes from daily attendance
    const workingDays = attendanceData.filter(d => !d.isWeekend);
    const totalAttendedClasses = workingDays.reduce((sum, d) => sum + d.count, 0);
    
    // Distribute attendance across subjects proportionally
    const classesPerSubject = Math.floor(totalAttendedClasses / subjects.length);
    const remainder = totalAttendedClasses % subjects.length;
    
    const updated = subjects.map((s, idx) => ({
      ...s,
      attendedClasses: classesPerSubject + (idx < remainder ? 1 : 0),
      totalClasses: Math.max(s.totalClasses, classesPerSubject + (idx < remainder ? 1 : 0))
    }));
    
    localStorage.setItem('student_subjects', JSON.stringify(updated));
  }

  // Get resources for student section
  getResourcesForStudent(section) {
    const resources = JSON.parse(localStorage.getItem('teacherResources') || '[]');
    return resources.filter(r => r.section === section);
  }

  // Get timetable for section
  getTimetableForSection(section) {
    const timetables = JSON.parse(localStorage.getItem('sectionTimetables') || '{}');
    return timetables[section] || null;
  }
}

export default new StudentDataService();
