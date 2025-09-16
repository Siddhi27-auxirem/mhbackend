// src/config/initDB.js
require('dotenv').config();
const db = require('./db');

const createTables = async () => {
    try {
        // Users table
        await db.query(`
            CREATE TABLE users (
            id INT PRIMARY KEY AUTO_INCREMENT,
            name VARCHAR(255),
            email VARCHAR(255) UNIQUE,
            password_hash VARCHAR(255),
            mobile VARCHAR(20),
            role ENUM('candidate','employer','admin') DEFAULT 'candidate',
            status ENUM('active','inactive') DEFAULT 'active',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        )
            `);

        // candidate profile table
        await db.query(`
            CREATE TABLE candidate_profiles (
            id INT PRIMARY KEY AUTO_INCREMENT,
            user_id INT,
            dob DATE,
            gender ENUM('male','female','other'),
            address TEXT,
            education_level VARCHAR(255),
            resume_url VARCHAR(255),
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        )
            `);

        // Employers table
        await db.query(`
            CREATE TABLE employers (
            id INT PRIMARY KEY AUTO_INCREMENT,
            user_id INT,
            company_name VARCHAR(255),
            logo_url VARCHAR(255),
            website VARCHAR(255),
            description TEXT,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        )
            `);

        // jobs table
        await db.query(`
            CREATE TABLE jobs (
            id INT PRIMARY KEY AUTO_INCREMENT,
            employer_id INT,
            category VARCHAR(255),
            title VARCHAR(255),
            description TEXT,
            location VARCHAR(255),
            salary_range VARCHAR(100),
            is_featured BOOLEAN DEFAULT FALSE,
            post_date DATE,
            last_date DATE,
            FOREIGN KEY (employer_id) REFERENCES employers(id)
        )
         `);

        // jobs translation table
        await db.query(`
        CREATE TABLE job_translations (
            id INT PRIMARY KEY AUTO_INCREMENT,
            job_id INT,
            language_code VARCHAR(10), -- 'en', 'hi', 'mr'
            title VARCHAR(255),
            department VARCHAR(255),
            qualification TEXT,
            description TEXT,
            UNIQUE(job_id, language_code),
            FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE
        )
            `);

        // Application table
        await db.query(`
            CREATE TABLE applications (
            id INT PRIMARY KEY AUTO_INCREMENT,
            job_id INT,
            candidate_id INT,
            applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            status ENUM('applied','shortlisted','rejected','selected') DEFAULT 'applied',
            FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE,
            FOREIGN KEY (candidate_id) REFERENCES users(id) ON DELETE CASCADE
        )
            `);

        // Result table
        await db.query(`
            CREATE TABLE results (
            id INT PRIMARY KEY AUTO_INCREMENT,
            exam_name VARCHAR(255),
            exam_type ENUM('main','preliminary','physical','technical'),
            exam_date DATE,
            total_candidates INT,
            qualified_candidates INT,
            success_rate FLOAT,
            download_url VARCHAR(255)
        )
            `);

        // Admit cards table
        await db.query(`
            CREATE TABLE admit_cards (
            id INT PRIMARY KEY AUTO_INCREMENT,
            exam_name VARCHAR(255),
            exam_date DATE,
            download_from DATE,
            exam_center VARCHAR(255),
            instructions TEXT,
            status ENUM('available','coming_soon','expired')
        )
            `);

        // Exam tracks table
        await db.query(`
                CREATE TABLE exam_tracks (
                id VARCHAR(50) PRIMARY KEY,
                category VARCHAR(50),
                total_duration VARCHAR(50),
                exam_date DATE
            )
              `);

        // Exam tracks translation table
        await db.query(`       
            CREATE TABLE exam_track_translations (
                id INT AUTO_INCREMENT PRIMARY KEY,
                exam_track_id VARCHAR(50),
                language_code VARCHAR(10),
                name VARCHAR(255),
                description TEXT,
                UNIQUE(exam_track_id, language_code),
                FOREIGN KEY (exam_track_id) REFERENCES exam_tracks(id) ON DELETE CASCADE
            )
                `);

        // subject table
        await db.query(`
            CREATE TABLE subjects (
                id VARCHAR(50) PRIMARY KEY,
                total_lessons INT,
                completed_lessons INT
            )
        `);

        // subject translation table
        await db.query(`
        CREATE TABLE subject_translations (
            id INT AUTO_INCREMENT PRIMARY KEY,
            subject_id VARCHAR(50),
            language_code VARCHAR(10),
            name VARCHAR(255),
            description TEXT,
            UNIQUE(subject_id, language_code),
            FOREIGN KEY (subject_id) REFERENCES subjects(id) ON DELETE CASCADE
        )
            `);

        // courses table
        await db.query(`
        CREATE TABLE courses (
            id VARCHAR(50) PRIMARY KEY,
            exam_track_id VARCHAR(50),
            duration VARCHAR(50),
            level ENUM('beginner','intermediate','advanced'),
            price DECIMAL(10,2),
            is_premium BOOLEAN,
            enrolled_count INT,
            rating DECIMAL(3,2),
            instructor VARCHAR(255),
            thumbnail TEXT,
            language_code VARCHAR(10),
            FOREIGN KEY (exam_track_id) REFERENCES exam_tracks(id)
        )
    `);

        // courses translation table
        await db.query(`
        CREATE TABLE course_translations (
            id INT AUTO_INCREMENT PRIMARY KEY,
            course_id VARCHAR(50),
            language_code VARCHAR(10),
            title VARCHAR(255),
            description TEXT,
            UNIQUE(course_id, language_code),
            FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
        )
    `);

     // courses subjects table
        await db.query(`
        CREATE TABLE course_subjects (
            course_id VARCHAR(50),
            subject_id VARCHAR(50),
            PRIMARY KEY(course_id, subject_id),
            FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
            FOREIGN KEY (subject_id) REFERENCES subjects(id) ON DELETE CASCADE
        );
    `);

    // questions table
        await db.query(`
        CREATE TABLE questions (
            id VARCHAR(50) PRIMARY KEY,
            correct_answer INT,
            difficulty ENUM('easy','medium','hard'),
            topic VARCHAR(255),
            subtopic VARCHAR(255),
            exam VARCHAR(100),
            language_code VARCHAR(10),
            source VARCHAR(255),
            year INT,
            tags JSON
        )
    `);

     // questions translation table
        await db.query(`
       CREATE TABLE question_translations (
            id INT AUTO_INCREMENT PRIMARY KEY,
            question_id VARCHAR(50),
            language_code VARCHAR(10),
            question_text TEXT,
            explanation TEXT,
            options JSON,
            UNIQUE(question_id, language_code),
            FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE
        )
    `);

    // test table
        await db.query(`
            CREATE TABLE tests (
            id VARCHAR(50) PRIMARY KEY,
            type ENUM('mock','sectional','topicwise'),
            duration INT,
            total_marks INT,
            negative_marking BOOLEAN,
            exam_track_id VARCHAR(50),
            is_live BOOLEAN,
            scheduled_time DATETIME NULL,
            attempts INT DEFAULT 0,
            max_attempts INT,
            FOREIGN KEY (exam_track_id) REFERENCES exam_tracks(id)
        )
    `);

     // test translation table
        await db.query(`
          CREATE TABLE test_translations (
            id INT AUTO_INCREMENT PRIMARY KEY,
            test_id VARCHAR(50),
            language_code VARCHAR(10),
            title VARCHAR(255),
            description TEXT,
            UNIQUE(test_id, language_code),
            FOREIGN KEY (test_id) REFERENCES tests(id) ON DELETE CASCADE
        )
    `);

    // test questions table
        await db.query(`
          CREATE TABLE test_questions (
            test_id VARCHAR(50),
            question_id VARCHAR(50),
            PRIMARY KEY(test_id, question_id),
            FOREIGN KEY (test_id) REFERENCES tests(id) ON DELETE CASCADE,
            FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE
        )
    `);

    // current affairs table
        await db.query(`
          CREATE TABLE current_affairs (
            id VARCHAR(50) PRIMARY KEY,
            category ENUM('maharashtra','national','international','sports','economy'),
            date DATE,
            language_code VARCHAR(10),
            importance ENUM('low','medium','high'),
            magazine_name VARCHAR(255),
            download_url VARCHAR(255)
        )
    `);

    // current affairs translations table
        await db.query(`
          CREATE TABLE current_affairs_translations (
            id INT AUTO_INCREMENT PRIMARY KEY,
            current_affairs_id VARCHAR(50),
            language_code VARCHAR(10),
            title VARCHAR(255),
            content TEXT,
            UNIQUE(current_affairs_id, language_code),
            FOREIGN KEY (current_affairs_id) REFERENCES current_affairs(id) ON DELETE CASCADE
        )
    `);

     // current affairs questions table
        await db.query(`
       CREATE TABLE current_affairs_questions (
            current_affairs_id VARCHAR(50),
        question_id VARCHAR(50),
            PRIMARY KEY(current_affairs_id, question_id),
            FOREIGN KEY (current_affairs_id) REFERENCES current_affairs(id) ON DELETE CASCADE,
            FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE
        )
    `);

    // mentors table
        await db.query(`
       CREATE TABLE mentors (
            id INT PRIMARY KEY AUTO_INCREMENT,
            name VARCHAR(255),
            expertise VARCHAR(255),
            language_code VARCHAR(10)
        )
    `);

    // mentors session table
        await db.query(`
      CREATE TABLE mentor_sessions (
            id INT PRIMARY KEY AUTO_INCREMENT,
            mentor_id INT,
            candidate_id INT,
            session_date DATETIME,
            status ENUM('scheduled','completed','cancelled'),
            FOREIGN KEY (mentor_id) REFERENCES mentors(id),
            FOREIGN KEY (candidate_id) REFERENCES users(id)
        )
    `);

     // study planner table
        await db.query(`
      CREATE TABLE study_planner (
            id INT PRIMARY KEY AUTO_INCREMENT,
            candidate_id INT,
            plan_date DATE,
            tasks TEXT,
            progress_percentage FLOAT,
        FOREIGN KEY (candidate_id) REFERENCES users(id)
        )
    `);

     // syllabus table
        await db.query(`
      CREATE TABLE syllabus (
            id INT PRIMARY KEY AUTO_INCREMENT,
            exam_name VARCHAR(255),
            category VARCHAR(255),
            subjects TEXT,
            exam_pattern VARCHAR(255),
            duration VARCHAR(100),
            total_marks INT,
            language_code VARCHAR(10)
        )
    `);

     // previous papers table
        await db.query(`
      CREATE TABLE previous_papers (
            id INT PRIMARY KEY AUTO_INCREMENT,
            exam_name VARCHAR(255),
            category VARCHAR(255),
            year YEAR,
            subject VARCHAR(255),
            language_code VARCHAR(10),
            exam_date DATE,
            download_count INT,
            download_url VARCHAR(255)
        )
    `);

    // notifications table
        await db.query(`
      CREATE TABLE notifications (
            id INT PRIMARY KEY AUTO_INCREMENT,
        user_id INT,
            type ENUM('all','exam_updates','results','circulars','job_notifications'),
            title VARCHAR(255),
            message TEXT,
            is_read BOOLEAN DEFAULT FALSE,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        )
    `);

     // subscription_plans table
        await db.query(`
      CREATE TABLE subscription_plans (
            id INT PRIMARY KEY AUTO_INCREMENT,
            name VARCHAR(255),
            price DECIMAL(10,2),
            duration_months INT,
            features TEXT
        )
    `);

    // payments  table
        await db.query(`
      CREATE TABLE payments (
            id INT PRIMARY KEY AUTO_INCREMENT,
            user_id INT,
            plan_id INT,
            amount DECIMAL(10,2),
            payment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            payment_method ENUM('upi','credit_card','debit_card','emi'),
            status ENUM('pending','completed','failed'),
            FOREIGN KEY (user_id) REFERENCES users(id),
            FOREIGN KEY (plan_id) REFERENCES subscription_plans(id)
        )
    `);

    // quick_access_links  table
        await db.query(`
      CREATE TABLE quick_access_links (
            id INT PRIMARY KEY AUTO_INCREMENT,
            title VARCHAR(255),
            description TEXT,
            icon_url VARCHAR(255),
            target_url VARCHAR(255),
            order_no INT,
            language_code VARCHAR(10),
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    `);

     await db.query(`
        CREATE TABLE deapartments (
        id INT PRIMARY KEY AUTO_INCREMENT,
        name VARCHAR(255)
        )
        `);

        console.log('✅ All tables created successfully');
    } catch (err) {
        console.error('❌ Error creating tables:', err);
    }
};

// Run the table creation
createTables();
