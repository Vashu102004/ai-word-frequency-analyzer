# 🤖 Gemini AI Word Analyzer

An AI-powered web application that analyzes word frequency and helps users improve their writing with Google Gemini AI.

## ✨ Features

- 📊 **Word Frequency Analysis** – Count the occurrences of a specific word.
- 🔍 **All Words Analysis** – Display the frequency of words in your text.
- ✍️ **AI Grammar Checker** – Detect and correct grammatical mistakes.
- 🚀 **AI Sentence Improvement** – Improve sentence clarity and readability.
- 💡 **AI Word Suggestions** – Get context-based synonyms and alternative words.
- 🌙 **Dark & Light Theme** – Switch between two beautiful themes.
- 📱 **Responsive Design** – Works on desktop and mobile devices.
- 🔐 **Secure API Integration** – Gemini API key is stored in the backend environment file.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| JavaScript | Frontend functionality |
| Node.js | Backend runtime |
| Express.js | Backend server and API routes |
| Google Gemini API | AI-powered text processing |
| Git & GitHub | Version control |

## 📁 Project Structure

```text
ai-word-frequency-analyzer/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
├── GOOGLE_API_SETUP.md
└── README.md
```

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Vashu102004/ai-word-frequency-analyzer.git
```

### 2. Open Project Folder

```bash
cd ai-word-frequency-analyzer
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Gemini API Key

Get your API key from [Google AI Studio](https://aistudio.google.com/app/apikey).

Create a `.env` file in the root directory:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Replace `your_gemini_api_key` with your actual Gemini API key.

**Important:** Never upload your `.env` file or API key to GitHub.

### 5. Start the Server

```bash
node server.js
```

### 6. Open in Browser

Visit:

```text
http://localhost:8080
```

## 📖 How to Use

1. Enter your sentence in the text area.
2. Enter a target word if you want to analyze its frequency.
3. Click **Analyze Frequency** to view word counts.
4. Click **Check Grammar** to correct grammatical mistakes.
5. Click **Improve Sentence** to improve your writing.
6. Click **Word Suggestions** to get AI-powered alternatives.
7. Use the theme toggle to switch between Dark and Light modes.

## 🔌 Backend API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/grammar` | Grammar correction |
| POST | `/api/improve` | Sentence improvement |
| POST | `/api/suggestions` | AI word suggestions |
| GET | `/test-gemini` | Test Gemini API connection |

## 🔒 Security

- Gemini API key is stored in the `.env` file.
- Environment variables are managed using `dotenv`.
- `.env` and `node_modules` are excluded through `.gitignore`.
- AI requests are processed through the Express.js backend.

## 🔮 Future Improvements

- Support for multiple languages.
- Export analysis results.
- Advanced text analytics.
- More AI-powered writing tools.
- User authentication and history.

## 👨‍💻 Author

**Vashu Patel**

- GitHub: [Vashu102004](https://github.com/Vashu102004)
- Project Repository: [AI Word Frequency Analyzer](https://github.com/Vashu102004/ai-word-frequency-analyzer)

---

⭐ If you like this project, consider giving it a star!