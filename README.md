# DailyQuestWarrior

DailyQuestWarrior is a todo list web app with RPG-style game elements.  
It makes daily task management more engaging by turning todo completion into a simple RPG battle and growth system.

## 🎮 Overview

This project is based on a daily todo list, but it adds RPG-style features such as quests, a samurai character, monster HP, attack effects, EXP, level progression, timeline records, and statistics.

Users can create quests, complete them, and watch the samurai attack the monster. The app also saves quest data, user settings, progress, and records in the browser using LocalStorage.

## ✨ Features

- Add, edit, complete, and delete quests
- Manage active, completed, and missed quests
- Quest difficulty system
- Quest category system
- RPG-style battle system
- Monster HP and defeat system
- Difficulty-based attack effects
- Player nickname, level, and EXP system
- Daily success streak tracking
- Timeline log for quest and battle records
- Statistics page with progress charts
- Drag & Drop quest ordering
- Dark mode toggle
- Animation ON / OFF setting
- Korean / English language toggle
- LocalStorage-based data saving
- Data reset option
- Favicon and custom image assets

## 🛠 Tech Stack

- HTML
- CSS
- JavaScript
- LocalStorage
- SortableJS
- i18next
- Chart.js

## 📌 Main Functions

### Quest Management

Users can add quests with a title, difficulty, category, and schedule information.  
Quests can be edited, completed, deleted, and reordered through Drag & Drop.

The app separates quests into three views:

- Active quests
- Completed quests
- Missed quests

### RPG Battle System

When a quest is completed, the samurai attacks the monster.  
The attack effect, damage, and EXP reward depend on the quest difficulty.

The battle screen includes:

- Samurai character
- Monster character
- Monster HP bar
- Attack effects
- Battle messages

### Player Growth

The player has a nickname, level, and EXP.  
Completing quests gives EXP, and the player can level up through repeated quest completion.

### Timeline

The timeline records major actions such as quest completion, monster damage, and monster defeat.  
This allows users to review their quest progress and battle history.

### Statistics

The statistics page summarizes the user's progress with records and charts.

It includes information such as:

- Completed quests
- Remaining quests
- Missed quests
- Success streak
- Defeated monsters
- Total damage
- Quest progress charts
- Difficulty and category statistics

### Settings

The settings page supports user customization.

Available settings:

- Animation ON / OFF
- Dark mode
- Nickname editing
- Korean / English language selection
- Data reset

## 🌐 Demo

https://steady-peony-2cf682.netlify.app/

## 📂 Project Structure

```text
DailyQuestWarrior/
├── index.html
├── main.js
├── style.css
└── assets/
    ├── bamboo_background.png
    ├── effect_heavy.png
    ├── effect_light.png
    ├── effect_normal.png
    ├── favicon.ico
    ├── samurai_cat_attack_heavy.png
    ├── samurai_cat_attack_light.png
    ├── samurai_cat_attack_normal.png
    ├── samurai_cat_idle_draw_ready.png
    └── wooden_dummy.png
```

## 🚀 How to Run

1. Download or clone this repository.
2. Open `index.html` in a web browser.
3. Start adding and completing quests.

No additional installation is required.

## 📖 Purpose

This project was created as a web programming project.  
The goal was to build a todo list application and improve it with interactive RPG-style game elements using HTML, CSS, and JavaScript.

## 👤 Author

CS at PKNU, South Korea.
