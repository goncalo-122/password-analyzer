# Password Strength Checker (TypeScript + Node.js)

A simple and interactive CLI tool that analyzes the strength of a password based on several rules:
- Contains numbers
- Contains lowercase letters
- Contains uppercase letters
- Contains special characters [?,!,#,_]
- Meets minimum length
- Returns a score, comments, and a final strength level (weak, strong, relentless)

The program runs in a loop and only stops when the user types "exit".

--------------------------------------------------

## Requirements

- Node.js >= 18
- npm 

--------------------------------------------------

## Features

- Written in TypeScript
- Runs in the terminal using Node.js
- Color-coded strength output:
  - Red   → weak ( <= 60 ) 
  - Blue  → relentless( > 80 )
  - Green → strong( <= 80 ) 
- Real-time password testing
- Clear feedback for each rule

--------------------------------------------------

## Project Structure

project/
│
├── src/
│   ├── main.ts
│   └── testPassword.ts
│
├── dist/
│   ├── main.js
│   └── testPassword.js
│
├── package.json
├── tsconfig.json
└── README.md

--------------------------------------------------

## How it works

1. The user enters a password
2. The program analyzes it using several rules
3. A score is calculated
4. Comments explain what is missing
5. A final strength level is shown in color
6. The loop repeats until the user types "exit"

--------------------------------------------------

## Installation

Make sure you have Node.js installed.

Clone the project and install dependencies:

    npm install

Build the project:

    npx tsc

Run the program:

    node dist/main.js

--------------------------------------------------

## Example Output

--- Results ---

Password: MyPass123!

Score: 80

Comments:
• You have at least one number
• You have at least one lowercase letter
• You have at least one uppercase letter
• You have at least one special character
• Your password has at least 8 characters

Strength: strong
