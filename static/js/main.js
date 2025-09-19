document.addEventListener('DOMContentLoaded', (event) => {
    const chatBox = document.getElementById('messages');
    const inputField = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');
    let chatHistory = []; // Store chat history for context

    const appendMessage = (message, sender) => {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('ui', 'message', 'segment');

        if (sender === 'user') {
            messageDiv.classList.add('user-message', 'right', 'aligned');
            messageDiv.innerHTML = `<p>${message}</p>`;
        } else {
            messageDiv.classList.add('model-message', 'left', 'aligned');
            // Use marked.js to convert markdown to HTML
            messageDiv.innerHTML = marked.parse(message);
        }

        chatBox.appendChild(messageDiv);
        chatBox.scrollTop = chatBox.scrollHeight;

        // Call highlight.js to format code blocks after they are added to the DOM
        if (sender === 'model') {
            hljs.highlightAll();
        }
    };

    const sendMessage = async () => {
        const message = inputField.value.trim();
        if (message === '') return;

        // Clear the initial welcome message if it's there
        const welcomeMessage = chatBox.querySelector('.ui.center.aligned.basic.inverted.segment');
        if (welcomeMessage) {
            welcomeMessage.remove();
        }

        appendMessage(message, 'user');
        inputField.value = '';
        sendBtn.disabled = true;
        inputField.disabled = true;

        // Add user message to chat history
        chatHistory.push({ role: 'user', content: message });

        // Add a loading indicator using Semantic UI loader
        const loadingIndicator = document.createElement('div');
        loadingIndicator.classList.add('ui', 'message','inverted', 'segment');
        loadingIndicator.innerHTML = `<div class="ui active centered inline loader"></div> <span style="color: #94a3b8; margin-left: 1rem;">Thinking...</span>`
        chatBox.appendChild(loadingIndicator);
        chatBox.scrollTop = chatBox.scrollHeight;

        try {
            const response = await fetch('/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ messages: chatHistory })
            });

            if (response.ok) {
                const data = await response.json();
                loadingIndicator.remove(); // Remove loading indicator
                appendMessage(data.response, 'model');
                // Add model response to chat history
                chatHistory.push({ role: 'assistant', content: data.response });
            } else {
                loadingIndicator.remove(); // Remove loading indicator
                appendMessage('Sorry, something went wrong. Please try again.', 'model');
                console.error('Server error:', response.statusText);
            }
        } catch (error) {
            loadingIndicator.remove(); // Remove loading indicator
            appendMessage('Failed to connect to the server. Please check your connection.', 'model');
            console.error('Fetch error:', error);
        } finally {
            sendBtn.disabled = false;
            inputField.disabled = false;
            inputField.focus();
        }
    };

    sendBtn.addEventListener('click', sendMessage);
    inputField.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
});
