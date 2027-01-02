CREATE DATABASE IF NOT EXISTS sayora_db;
USE sayora_db;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(100) NOT NULL,
    name VARCHAR(150) NOT NULL,
    email VARCHAR(191) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(100) DEFAULT 'SLSL Learner & User',
    phone VARCHAR(20) DEFAULT '',
    bio TEXT,
    member_since VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS user_settings (
    email VARCHAR(191) PRIMARY KEY,
    outputLanguage VARCHAR(50) DEFAULT 'English',
    signStandard VARCHAR(100) DEFAULT 'SLSL (Sri Lankan Sign Language)',
    autoStartCamera BOOLEAN DEFAULT FALSE,
    highContrastText BOOLEAN DEFAULT FALSE,
    soundEffects BOOLEAN DEFAULT TRUE,
    notifications BOOLEAN DEFAULT TRUE,
    saveHistory BOOLEAN DEFAULT TRUE,
    FOREIGN KEY (email) REFERENCES users(email) ON DELETE CASCADE ON UPDATE CASCADE
);
