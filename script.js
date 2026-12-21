const trackingForm = document.getElementById('tracking-form');
const trackingInput = document.getElementById('tracking-input');
const trackingResult = document.getElementById('tracking-result');

trackingForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const code = trackingInput.value.trim() || '1234567890';
  trackingResult.textContent = `Shipment #${code}: In transit — En Route to NY, 10001 (ETA: Tomorrow).`;
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// Chat widget logic
const greeting = document.getElementById('chat-greeting');
const closeGreetingBtn = document.getElementById('chat-close');
const panel = document.getElementById('chat-panel');
const closePanelBtn = document.getElementById('chat-panel-close');
const launcher = document.getElementById('chat-launcher');
const badge = document.getElementById('chat-badge');
const messages = document.getElementById('chat-messages');

const cannedReplies = {
  question: {
    user: 'I have a question',
    bot: 'Sure! You can track any shipment in the "Track Your Package" section or book a pickup in under 2 minutes.'
  },
  more: {
    user: 'Tell me more',
    bot: 'Standard covers up to 5kg, Priority guarantees next-day delivery with GPS, and Freight supports commercial API routing.'
  }
};

function openChatWith(topic) {
  if (badge) badge.hidden = true;
  if (greeting) greeting.hidden = true;
  if (panel) panel.hidden = false;

  if (topic && cannedReplies[topic] && messages) {
    const userEl = document.createElement('div');
    userEl.className = 'msg user';
    userEl.textContent = cannedReplies[topic].user;

    const botEl = document.createElement('div');
    botEl.className = 'msg bot';
    botEl.textContent = cannedReplies[topic].bot;

    messages.append(userEl, botEl);
    messages.scrollTop = messages.scrollHeight;
  }
}

closeGreetingBtn?.addEventListener('click', () => {
  if (greeting) greeting.hidden = true;
});

launcher?.addEventListener('click', () => {
  const willOpen = panel?.hidden;
  if (panel) panel.hidden = !willOpen;
  if (willOpen && badge) badge.hidden = true;
});

closePanelBtn?.addEventListener('click', () => {
  if (panel) panel.hidden = true;
});

document.querySelectorAll('.chat-chip').forEach((btn) => {
  btn.addEventListener('click', () => openChatWith(btn.dataset.topic));
});