/* UI + free AI model that runs inside the browser (WebLLM). No API key. */
const LIB = 'https://cdn.jsdelivr.net/npm/@mlc-ai/web-llm@0.2.79/+esm';
const MODEL = 'Llama-3.2-1B-Instruct';   // change to try another model
const $ = id => document.getElementById(id);
const history = [];                      // conversation memory: {role, content}
let ai = null, busy = false;

function addMessage(kind, content, isHTML = false) {
  const el = document.createElement('div');
  el.className = 'msg ' + kind;
  el[isHTML ? 'innerHTML' : 'textContent'] = content;
  $('chat').appendChild(el);
  $('chat').scrollTop = $('chat').scrollHeight;
  return el;
}

$('load').onclick = async () => {
  $('load').disabled = true;
  try {
    const gpu = navigator.gpu && await navigator.gpu.requestAdapter();
    if (!gpu) throw new Error('this browser or device has no WebGPU. Try the latest Chrome or Edge on a computer');
    const bits = gpu.features.has('shader-f16') ? 'q4f16_1' : 'q4f32_1';
    $('status').textContent = 'Loading the model…';
    const { CreateMLCEngine } = await import(LIB);
    ai = await CreateMLCEngine(`${MODEL}-${bits}-MLC`, {
      initProgressCallback: p => $('status').textContent = p.text
    });
    $('status').textContent = 'AI mode: the model is running on your device.';
    $('load').textContent = 'AI model on';
  } catch (err) {
    $('status').textContent = 'Could not start AI mode: ' + err.message + '. Basic mode still works.';
    $('load').disabled = false;
  }
};

// Look up facts in your knowledge graph so the model has something reliable to use
function facts(question) {
  if (!scan(tok(question).map(stem)).length) return '';
  const box = document.createElement('div');
  box.innerHTML = respond(question);
  box.querySelector('details')?.remove();
  return box.innerText || box.textContent;
}

async function askModel(question) {
  const notes = facts(question);
  const system = 'You are AQUA, a friendly, clear assistant. Say so when you are not sure.' +
    (notes ? '\nUse these notes if they fit the question:\n' + notes : '');
  history.push({ role: 'user', content: question });
  const out = addMessage('ai', '…');
  let text = '';
  try {
    const stream = await ai.chat.completions.create({
      messages: [{ role: 'system', content: system }, ...history.slice(-7)],
      temperature: 0.6, max_tokens: 600, stream: true
    });
    for await (const part of stream) {
      text += part.choices[0]?.delta?.content || '';
      out.textContent = text;
      $('chat').scrollTop = $('chat').scrollHeight;
    }
    history.push({ role: 'assistant', content: text });
  } catch (err) {
    history.pop();
    out.textContent = 'The model stopped: ' + err.message + '. Send your message again.';
  }
}

$('form').onsubmit = async e => {
  e.preventDefault();
  const q = $('input').value.trim();
  if (!q || busy) return;
  busy = $('send').disabled = true;
  $('input').value = '';
  addMessage('user', q);
  if (ai) await askModel(q);
  else addMessage('ai basic', respond(q), true);
  busy = $('send').disabled = false;
};

$('input').onkeydown = e => {
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('form').requestSubmit(); }
};

addMessage('ai', 'Hi! Ask me "What happens if plants stopped transpiring?" or turn on the AI model to chat about anything.');
