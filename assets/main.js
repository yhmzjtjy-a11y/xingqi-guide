(() => {
  const menuButton = document.querySelector('[data-menu-toggle]');
  const menu = document.querySelector('[data-menu]');

  if (menuButton && menu) {
    menuButton.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('is-open');
      document.body.classList.toggle('menu-open', isOpen);
      menuButton.setAttribute('aria-expanded', String(isOpen));
    });

    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menu.classList.remove('is-open');
        document.body.classList.remove('menu-open');
        menuButton.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const subscribeForm = document.querySelector('[data-subscribe-form]');
  if (subscribeForm) {
    const message = subscribeForm.parentElement.querySelector('[data-form-message]');
    subscribeForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const email = new FormData(subscribeForm).get('email');
      if (!email || !String(email).includes('@')) {
        message.textContent = '请填写有效的邮箱地址。';
        return;
      }
      message.textContent = '感谢你的兴趣。正式上线后，我们会邀请你确认订阅。';
      subscribeForm.reset();
    });
  }

  const filterButtons = document.querySelectorAll('[data-filter]');
  const stories = document.querySelectorAll('[data-story]');
  if (filterButtons.length && stories.length) {
    filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const filter = button.dataset.filter;
        filterButtons.forEach((item) => {
          item.classList.toggle('active', item === button);
          item.setAttribute('aria-pressed', String(item === button));
        });
        stories.forEach((story) => {
          const categories = story.dataset.story.split(' ');
          story.hidden = filter !== 'all' && !categories.includes(filter);
        });
      });
    });
  }
})();
