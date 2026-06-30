require('dotenv').config()
const { db } = require('../config')
const { hashPassword } = require('../utils/encryption')

const seedContent = async () => {
  try {
    const usersCollection = db.collection('users')
    const coursesCollection = db.collection('courses')
    const materialsCollection = db.collection('materials')
    const studentsCollection = db.collection('students')
    const quizzesCollection = db.collection('quizzes')

    const now = new Date().toISOString()

    const teacherSnapshot = await usersCollection.where('role', '==', 'teacher').limit(1).get()
    let teacherId
    if (teacherSnapshot.empty) {
      const teacherData = {
        username: 'teacher1',
        password: hashPassword('teacher123'),
        email: 'teacher@pastoral.com',
        firstName: 'John',
        lastName: 'Doe',
        role: 'teacher',
        isActive: true,
        createdAt: now,
        updatedAt: now
      }
      const teacherRef = await usersCollection.add(teacherData)
      teacherId = teacherRef.id
      console.log(`Teacher created with ID: ${teacherId}`)
    } else {
      teacherId = teacherSnapshot.docs[0].id
      console.log(`Using existing teacher with ID: ${teacherId}`)
    }

    const courseData = {
      title: 'Introduction to Biblical Studies',
      description: 'A comprehensive course on biblical history, theology, and interpretation',
      teacherId: teacherId,
      createdAt: now,
      updatedAt: now
    }
    const courseRef = await coursesCollection.add(courseData)
    const courseId = courseRef.id
    console.log(`Course created with ID: ${courseId}`)

    const materials = [
      {
        courseId: courseId,
        title: 'Welcome to the Course',
        type: 'text',
        content: 'Welcome to Introduction to Biblical Studies. This course covers fundamental concepts of biblical interpretation and theology.',
        duration: null,
        createdAt: now,
        updatedAt: now
      },
      {
        courseId: courseId,
        title: 'Old Testament Overview',
        type: 'text',
        content: 'The Old Testament consists of 39 books divided into several categories: Law, History, Wisdom, and Prophecy. This section provides an overview of each.',
        duration: null,
        createdAt: now,
        updatedAt: now
      },
      {
        courseId: courseId,
        title: 'Sample Video Lecture',
        type: 'video',
        content: 'base64encodedvideocontentwouldbeplacedhereforproduction',
        duration: 1800,
        createdAt: now,
        updatedAt: now
      }
    ]

    for (const material of materials) {
      const materialRef = await materialsCollection.add(material)
      console.log(`Material created: ${material.title} (ID: ${materialRef.id})`)
    }

    const students = [
      {
        username: 'student1',
        password: hashPassword('student123'),
        email: 'student1@pastoral.com',
        firstName: 'Jane',
        lastName: 'Smith',
        courseId: courseId,
        teacherId: teacherId,
        isActive: true,
        createdAt: now,
        updatedAt: now
      },
      {
        username: 'student2',
        password: hashPassword('student123'),
        email: 'student2@pastoral.com',
        firstName: 'Michael',
        lastName: 'Johnson',
        courseId: courseId,
        teacherId: teacherId,
        isActive: true,
        createdAt: now,
        updatedAt: now
      }
    ]

    for (const student of students) {
      const studentRef = await studentsCollection.add(student)
      console.log(`Student created: ${student.firstName} ${student.lastName} (ID: ${studentRef.id})`)
    }

    const quizData = {
      courseId: courseId,
      title: 'Biblical Basics Quiz',
      questions: [
        {
          id: 1,
          question: 'How many books are in the Old Testament?',
          type: 'multiple-choice',
          options: ['39', '27', '66', '53'],
          correctAnswer: '39'
        },
        {
          id: 2,
          question: 'What is the primary focus of the Gospels?',
          type: 'multiple-choice',
          options: ['Life of Jesus', 'Early Church History', 'Paul\'s Letters', 'Old Testament Law'],
          correctAnswer: 'Life of Jesus'
        }
      ],
      createdAt: now,
      updatedAt: now
    }
    const quizRef = await quizzesCollection.add(quizData)
    console.log(`Quiz created with ID: ${quizRef.id}`)

    console.log('\nSeed data created successfully!')
    console.log(`Teacher login: username=teacher1, password=teacher123`)
    console.log(`Student login: username=student1, password=student123`)
  } catch (e) {
    console.error('Error seeding content:', e)
  } finally {
    process.exit(0)
  }
}

seedContent()
