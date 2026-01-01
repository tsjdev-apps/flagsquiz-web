# 🏴 Quiz Web - Flags & Capitals

An interactive web application to test your knowledge about the flags and capitals of the world. Built with HTML, JavaScript, and Bulma CSS framework.

![Flags Quiz](https://img.shields.io/badge/Status-Active-success)
![License](https://img.shields.io/badge/License-MIT-blue)

## 🌐 Live Demo

**Play the quiz now:** [https://tsjdev-apps.github.io/flagsquiz-web/](https://tsjdev-apps.github.io/flagsquiz-web/)

## 🎮 Features

### Core Gameplay

#### Flags Quiz
- **Flag Recognition**: Identify countries by their flags
- **Multiple Choice**: 4 answer options per question
- **Timed Challenges**: 10 seconds to answer each question
- **Score Tracking**: Earn 5 points for each correct answer
- **Game Over**: One wrong answer or timeout ends the game

#### Capitals Quiz (New!)
Three exciting game modes to learn world capitals:

1. **Country Name → Capital**: See the country name, guess the capital
2. **Flag → Capital**: See the flag, guess the capital
3. **Capital → Country**: See the capital, guess the country

- **Interactive Mode Selection**: Choose your preferred learning style
- **Same Scoring System**: 5 points per correct answer
- **Supports 239 Countries**: All countries with defined capitals

### User Experience

- **🌐 Multi-language Support**: English and German
  - Automatic browser language detection
  - Persistent language preference (LocalStorage)
  
- **🔊 Sound Effects**:
  - Correct answer sound
  - Wrong answer sound
  - Toggle sound on/off

- **🎨 Modern UI**:
  - Custom color palette (#308695, #D45769, #E69D45, #455054, #D4CFC9)
  - Lottie animation on start screen
  - Responsive design for mobile and desktop
  - Smooth transitions and hover effects

- **📱 Mobile Optimized**:
  - Responsive layout
  - Touch-friendly buttons
  - Optimized font sizes
  - No scrolling required

### Technical Features

- 248 countries with flags from [FlagCDN](https://flagcdn.com)
- 239 countries with verified capital cities (English & German)
- Dynamic content filtering for each quiz mode
- LocalStorage for language preferences
- Real-time timer countdown
- Game statistics (score, duration)

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Python 3.x (for local development server) or any other HTTP server

### Installation

1. Clone the repository:

```bash
git clone https://github.com/tsjdev-apps/flagsquiz-web.git
cd flagsquiz-web
```

1. Start a local web server:

```bash
python -m http.server 8000
```

1. Open your browser and navigate to:

```bash
http://localhost:8000
```

## 📁 Project Structure

```text
flagsquiz-web/
├── assets/
│   ├── animations/
│   │   └── quiz.json           # Lottie animation
│   ├── audio/
│   │   ├── answercorrect.mp3   # Correct answer sound
│   │   └── answerwrong.mp3     # Wrong answer sound
│   └── data/
│       └── countries.json      # Country data with codes
├── css/
│   └── styles.css              # Custom styles
├── js/
│   └── app.js                  # Main application logic
├── .gitignore                  # Git ignore file
├── favicon.ico                 # Website favicon
├── index.html                  # Main HTML file
├── LICENSE                     # MIT License
└── README.md                   # Project documentation
```

## 🎯 How to Play

### Starting the Quiz

1. **Select Language**: Choose between English (EN) or German (DE)
2. **Choose Quiz Type**:
   - **Flags Quiz**: Test your flag knowledge
   - **Capitals Quiz**: Test your geography knowledge

### Flags Quiz Gameplay

1. **Start Quiz**: Click the "Start Flags Quiz" button
2. **Answer Questions**:
   - Look at the flag displayed
   - Select the correct country name from 4 options
   - You have 10 seconds per question
3. **Scoring**:
   - ✅ Correct answer: +5 points, continue to next question
   - ❌ Wrong answer or timeout: Game Over
4. **View Results**: See your final score and game duration

### Capitals Quiz Gameplay

1. **Start Quiz**: Click the "Start Capitals Quiz" button
2. **Select Game Mode**:
   - 🏙️ **Country Name → Capital**: Read the country name and guess its capital
   - 🏴 **Flag → Capital**: See the flag and guess the capital
   - 🗺️ **Capital → Country**: Read the capital and guess the country
3. **Answer Questions**:
   - Answer one of the 4 multiple choice options
   - You have 10 seconds per question
4. **Scoring**:
   - ✅ Correct answer: +5 points, continue to next question
   - ❌ Wrong answer or timeout: Game Over
5. **View Results**: See your final score and game duration

## 🛠️ Technologies Used

- **HTML5**: Structure and semantics
- **CSS3**: Styling with custom properties
- **JavaScript (ES6+)**: Game logic and interactivity
- **[Bulma CSS](https://bulma.io/)**: CSS framework for responsive design
- **[Font Awesome](https://fontawesome.com/)**: Icons
- **[Lottie Player](https://lottiefiles.com/)**: Animated illustrations
- **[FlagCDN](https://flagcdn.com/)**: Flag images

## 🌍 Country & Capital Data

The quiz includes:

- **248 Countries**: All countries and territories with flags
- **239 Countries with Capitals**: Countries with verified English and German capital names
- **9 Countries Excluded**: Countries without defined capitals (e.g., Antarctica, Bolivia, South Africa)

Data structure includes:
- ISO 3166-1 alpha-2 country codes (lowercase)
- English country names
- German country names
- English capital names (where available)
- German capital names (where available)

Data source: `assets/data/countries.json`

## 🎨 Color Palette

| Color | Hex Code | Usage |
|-------|----------|-------|
| Teal | `#308695` | Primary color (navbar, correct answers) |
| Pink | `#D45769` | Wrong answers, game over |
| Orange | `#E69D45` | Timer, accents |
| Dark Slate | `#455054` | Footer, text |
| Light Gray | `#D4CFC9` | Buttons, backgrounds |

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Flag images provided by [FlagCDN](https://flagcdn.com)
- UI framework by [Bulma](https://bulma.io/)
- Icons by [Font Awesome](https://fontawesome.com/)
- Animation support by [Lottie](https://lottiefiles.com/)
