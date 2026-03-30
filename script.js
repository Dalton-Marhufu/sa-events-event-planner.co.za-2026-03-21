const button = document.getElementById('briefButton');
const status = document.getElementById('briefStatus');

if (button) {
  button.addEventListener('click', async () => {
    const text = 'Hi Event Planner, I\'m planning a Johannesburg event and need help with the event type, guest count, venue options, branding/styling needs, and on-the-day coordination. Please let me know your next available planning call.';
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = 'Enquiry prompt copied to clipboard.';
    } catch {
      status.textContent = 'Copy failed. You can still call 078 854 5415.';
    }
  });
}
