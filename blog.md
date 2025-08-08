# Step by step instructions for a Chat bot

Step by step instructions for building a chat bot

## Prerequisites
- ollama
- python3
- pip

Install and run ollama
```bash
curl -fsSL https://ollama.com/install.sh | sh
ollama run llama3
```


## Scafold 
Create the following layout
```bash
sre-language-bot/
├── static/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── main.js
├── templates/
│   └── index.html
└── app.py

```

The ccs and js can remain empty for now

We setup a basic flask app in app.py
```python
import os
import requests
import json
from flask import Flask, request, jsonify, render_template

# Initialize Flask
app = Flask(__name__)

# Home route to serve the HTML UI from the templates folder
@app.route('/')
def index():
    # load the html on the default route
    return render_template('index.html')


if __name__ == '__main__':
    # Flask will run on localhost:5000 by default.
    # The debug=True flag automatically reloads the server on code changes.
    app.run(debug=True)
```
And add something to index.html

```html
<!DOCTYPE html>
<html lang="en">
<head>
</head>
<body>
    <h1>Chat bot goes here</h1>
</body>
</html>
```
Run the `python app.py` to see if it works
```bash
python app.py
 * Serving Flask app 'app'
 * Debug mode: on
WARNING: This is a development server. Do not use it in a production deployment. Use a production WSGI server instead.
 * Running on http://127.0.0.1:5000
Press CTRL+C to quit
 * Restarting with stat
 * Debugger is active!
 * Debugger PIN: 661-293-891
127.0.0.1 - - [08/Aug/2025 12:42:06] "GET / HTTP/1.1" 200 -
127.0.0.1 - - [08/Aug/2025 12:42:06] "GET /favicon.ico HTTP/1.1" 404 -

```
![](./static/img/Chatbotgoeshere.png)

## Add the chat bot post request
In app.py we add the post request, basically create a /chat endpoint and create a prompt for the llm in payload.messages.content
```python
@app.route('/chat', methods=['POST'])
def chat():
    # get the chat history
    data = request.json
    chat_history = data.get('messages', [])

    if not chat_history:
        return jsonify({'error': 'No message history provided'}), 400

    try:
        ollama_model = "llama3"
        ollama_api_url = "http://localhost:11434/api/chat"

        # The payload for the Ollama API request, including a specialized system prompt
        payload = {
            "model": ollama_model,
            "stream": False,  # We want a single, complete response
            "messages": [
                            {
                                "role": "system",
                                "content": "You are a helpful and knowledgeable assistant specializing in **Golang, Python,Bash and JavaScript** programming and **Site Reliability Engineering (SRE)** with a focus on **Kubernetes**. Provide detailed, accurate, and professional answers to technical questions. Always respond in markdown format."
                            }
                        ] + chat_history  # Append the user's messages after the system prompt
        }

        # Send the request to the Ollama API
        response = requests.post(ollama_api_url, json=payload, timeout=120)
        response.raise_for_status()  # Raise an error for bad status codes

        # Parse the JSON response from Ollama
        ollama_data = response.json()
        # Extract the content from the model's message
        model_response = ollama_data['message']['content']

        return jsonify({'response': model_response})
    # Add some error handling
    except requests.exceptions.RequestException as e:
        print(f"Error calling Ollama API: {e}")
        return jsonify(
            {'error': 'Failed to connect to Ollama server. Please ensure it is running and accessible.'}), 500
    except Exception as e:
        print(f"An unexpected error occurred: {e}")
        return jsonify({'error': 'An internal server error occurred.'}), 500
```
Now test its working with a curl to the /chat endpoint

```bash
curl -X POST -H "Content-Type: application/json" -d '{"messages": [{"role": "user", "content": "how are you."}]}' http://127.0.0.1:5000/chat
 
{
  "response": "**I'm doing well, thank you for asking!** I'm a knowledgeable assistant specializing in Golang, Python, Bash, and JavaScript programming, as well as Site Reliability Engineering (SRE) with a focus on Kubernetes. I'm here to help answer any technical questions you may have, so feel free to ask me anything! **Let's get started!**"
}

```
Ok that's pretty much the backend created

