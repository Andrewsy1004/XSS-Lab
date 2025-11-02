const messages = [];

export function addMessage(msg) {
  messages.push(String(msg || ''));
}

export function allMessages() {
  return [...messages]; 
}

export function clearMessages() {
  messages.length = 0;
}
