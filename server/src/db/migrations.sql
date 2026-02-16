CREATE DATABASE IF NOT EXISTS freshlychateddb;

USE freshlychateddb;

CREATE TABLE IF NOT EXISTS Users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)

-- CREATE TABLE IF NOT EXISTS ChatRooms {
--     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
--     name VARCHAR(100) NOT NULL,
--     description VARCHAR(255),
--     image_url VARCHAR(255),
--     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
--     member_count INT DEFAULT 2
-- }

CREATE TABLE IF NOT EXISTS UserChats (
    user_id UUID REFERENCES Users(id),
    friend_id UUID REFERENCES Users(id),
    chat_id TEXT NOT NULL,
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)

CREATE TABLE IF NOT EXISTS PendingReq{
    sender_id UUID REFRERENCES Users(id),
    receiver_id UUID REFRERENCES Users(id),
    chat_id TEXT NOT NULL;
}

CREATE TABLE IF NOT EXISTS Message {
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    chat_id UUID REFRERENCES ChatRooms(id) ON DELETE CASCADE,
    sender_id UUID REFRERENCES Users(id) ON DELETE_CASCADE,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
}