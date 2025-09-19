# SRE Language Bot 🤖

A modern web-based chatbot specializing in **Site Reliability Engineering (SRE)**, **Golang**, **Python**, and **JavaScript** programming. Built with Flask ,javascript and powered by Ollama's Llama3 model.

![SRE Language Bot](static/img/ui-working.png)

## 📋 Prerequisites

Before running the application, ensure you have:

- **Python 3.7+** installed
- **Ollama** installed and running
- **Llama3 model** pulled in Ollama

### Install Ollama and Llama3

```bash
# Install Ollama (Linux/macOS)
curl -fsSL https://ollama.ai/install.sh | sh

# Pull the Llama3 model
ollama pull llama3

# Start Ollama service
ollama serve
```

## 🚀 Installation & Setup

1. **Clone the repository**
```bash
   git clone https://github.com/austincunningham/sre-language-bot
   cd sre-language-bot
   ```

2. **Install Python dependencies**
```bash
   pip install flask requests
   ```

3. **Ensure Ollama is running**
```bash
   # In a separate terminal
   ollama serve
   ```

4. **Run the application**
```bash
   python app.py
   ```
   Expected output
```bash
   python app.py
 * Serving Flask app 'app'
 * Debug mode: off
WARNING: This is a development server. Do not use it in a production deployment. Use a production WSGI server instead.
 * Running on http://127.0.0.1:5000
Press CTRL+C to quit
127.0.0.1 - - [19/Sep/2025 14:48:47] "GET / HTTP/1.1" 200 -
127.0.0.1 - - [19/Sep/2025 14:48:47] "GET /static/ccs/style.css HTTP/1.1" 200 -
127.0.0.1 - - [19/Sep/2025 14:48:47] "GET /static/js/main.js HTTP/1.1" 200 -
127.0.0.1 - - [19/Sep/2025 15:04:53] "POST /chat HTTP/1.1" 200 -
127.0.0.1 - - [19/Sep/2025 15:10:34] "POST /chat HTTP/1.1" 200 -
```

5. **Access the application**
   Open your browser and navigate to: `http://127.0.0.1:5000`

## 📁 Project Structure

```
sre-language-bot/
├── app.py                 # Flask application server
├── templates/
│   └── index.html        # Main HTML template
├── static/
│   ├── css/
│   │   └── style.css     # Custom styling
│   ├── js/
│   │   └── main.js       # Frontend JavaScript
│   └── img/
│       ├── ui-screenshot.png
│       └── ui-working.png
└── Readme.md            # This file
```

## 📝 API Endpoints

- `GET /` - Serves the main chat interface
- `POST /chat` - Processes chat messages and returns AI responses

### Chat API Request Format
```json
{
  "messages": [
    {
      "role": "user",
      "content": "Your question here"
    }
  ]
}
```

### Chat API Response Format
```json
{
  "response": "AI generated response in markdown format"
}
```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).


