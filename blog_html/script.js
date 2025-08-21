// 🔍 Live Search
document.getElementById('searchInput')?.addEventListener('keyup', function () {
  const keyword = this.value.toLowerCase();
  document.querySelectorAll('.post-card').forEach(card => {
    const title = card.querySelector('.post-title').textContent.toLowerCase();
    card.style.display = title.includes(keyword) ? 'block' : 'none';
  });
});

// ❤️ Like Button Toggle
document.querySelectorAll('.like-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.textContent = btn.textContent === '❤️ Like' ? '💖 Liked' : '❤️ Like';
    btn.classList.toggle('liked');
  });
});



// 📖 Read More Modal Logic
document.addEventListener('DOMContentLoaded', function () {
  const modal = document.getElementById('modal');
  const modalTitle = modal.querySelector('h2');
  const modalContent = modal.querySelector('p');
  const closeBtn = modal.querySelector('.close');
  const readMoreButtons = document.querySelectorAll('.btn-small');

  const blogData = [
    {
      title: 'How to Start Blogging',
      content: 'You’ll learn everything from choosing a platform to building your personal brand. Tips, tools, and mindset to get started today.'
    },
    {
      title: '10 Best Travel Tips',
      content: 'Pack light, research ahead, embrace local culture — here are 10 pro travel tips to make your trip smooth and memorable.'
    },
    {
      title: 'Understanding JavaScript',
      content: 'Start from variables, move through loops, conditionals, and dive into DOM, closures, and ES6+ concepts in simple terms.'
    },
    {
      title: 'Healthy Eating on a Budget',
      content: 'You don’t have to spend a fortune to eat healthy. We show you meal plans, affordable options, and smart grocery tips.'
    },
    {
      title: 'Top Books in 2025',
      content: 'From best-selling thrillers to mind-opening non-fiction, check out our handpicked list of 2025’s most impactful books.'
    },
    {
      title: 'Learning AI with Python',
      content: 'A beginner-friendly journey into the world of artificial intelligence using Python – covers libraries, models, and projects.'
    }
  ];

  readMoreButtons.forEach((btn, index) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      modalTitle.textContent = blogData[index].title;
      modalContent.textContent = blogData[index].content;
      modal.style.display = 'block';
    });
  });

  closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
  });

  window.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.style.display = 'none';
    }
  });
});
