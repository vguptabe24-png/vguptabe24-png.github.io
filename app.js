// HealthBot AI - Live Demo
const healthBotDemo =
  'https://healthbot-ai-production.up.railway.app/';

function createDemoButton() {
  const link = document.createElement('a');

  link.href = healthBotDemo;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.className = 'btn primary';

  link.innerHTML = `
    Live Demo
    <svg width="17" height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true">
      <path d="M14 3h7v7"/>
      <path d="M21 3L10 14"/>
      <path d="M10 4H5a2 2 0 0 0-2 2v13
      a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-5"/>
    </svg>
  `;

  return link;
}

// Add demo link to HealthBot project card
const healthCard = document.querySelector('#cards .card');

if (healthCard) {
  const detailsButton = healthCard.querySelector('.open');

  const demoButton = createDemoButton();

  demoButton.style.cssText = `
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    margin-top: 14px;
    padding: 10px 16px;
    font-size: 14px;
    align-self: flex-start;
  `;

  detailsButton.after(demoButton);

  // Add demo button inside project details
  detailsButton.addEventListener('click', () => {
    const detail = document.querySelector('#detail');
    const repository = detail.querySelector('a.btn');

    if (repository) {
      const actions = document.createElement('div');

      actions.style.cssText = `
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 12px;
        margin-top: 24px;
      `;

      repository.style.margin = '0';

      const modalDemo = createDemoButton();
      modalDemo.style.margin = '0';

      repository.replaceWith(actions);
      actions.append(repository, modalDemo);
    }
  });
}
