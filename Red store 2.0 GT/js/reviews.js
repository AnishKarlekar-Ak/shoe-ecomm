/**
 * Reviews System for Red Store
 */

const DEFAULT_REVIEWS = {
  1: [
    { name: 'Arjun Kapoor', rating: 5, date: 'March 20, 2026', text: 'Absolutely love this product. The quality is top-notch and delivery was super fast. Would recommend to everyone!' },
    { name: 'Priya Sharma', rating: 4, date: 'February 15, 2026', text: 'Great product for the price. Fits perfectly and looks even better in person than in photos.' }
  ],
  6: [
    { name: 'Sameer Khan', rating: 5, date: 'March 18, 2026', text: 'Excellent leather quality. These shoes are both stylish and durable.' },
    { name: 'Ananya Roy', rating: 4, date: 'March 10, 2026', text: 'Very comfortable for all-day wear. The lace-up mechanism is study.' }
  ],
  9: [
    { name: 'Vikram Singh', rating: 5, date: 'March 15, 2026', text: 'Perfect for hiking! They provide great grip and support.' },
    { name: 'Neha Gupta', rating: 5, date: 'February 28, 2026', text: 'Rugged and tough. Exactly what I needed for my outdoor trips.' }
  ],
  10: [
    { name: 'Rahul Varma', rating: 4, date: 'March 5, 2026', text: 'Sleek design. Great for casual outings at night.' }
  ],
  11: [
    { name: 'Siddharth M.', rating: 5, date: 'March 21, 2026', text: 'Premium feel. These are the best pair of shoes I have ever owned.' },
    { name: 'Isha K.', rating: 5, date: 'March 12, 2026', text: 'The cushioning is top-tier. Worth every rupee!' }
  ],
  12: [
    { name: 'Karan J.', rating: 4, date: 'March 22, 2026', text: 'Very lightweight and breathable. Great for summer.' }
  ],
  2: [
    { name: 'Rahul Varma', rating: 5, date: 'March 1, 2026', text: 'The hoodie is super comfortable. Perfect for gym and casual wear.' },
    { name: 'Aman S.', rating: 4, date: 'February 20, 2026', text: 'Great fit and the fabric is very soft. Highly recommended.' }
  ],
  5: [
    { name: 'Zoya H.', rating: 5, date: 'March 11, 2026', text: 'This jacket looks amazing and keeps me warm. Love the flame design!' }
  ],
  7: [
    { name: 'Divya P.', rating: 4, date: 'March 8, 2026', text: 'Simple yet stylish. The print quality is good.' }
  ],
  13: [
    { name: 'Mehak L.', rating: 5, date: 'March 19, 2026', text: 'Beautiful color combination. The polycotton fabric is very breathable.' }
  ],
  3: [
    { name: 'Amit B.', rating: 5, date: 'March 14, 2026', text: 'Stunning watch! The build quality is exceptional and it looks very premium.' }
  ],
  8: [
    { name: 'Sonia V.', rating: 4, date: 'March 2, 2026', text: 'Great fit and style. Perfect for sunny days.' }
  ],
  14: [
    { name: 'Rajat S.', rating: 5, date: 'March 20, 2026', text: 'The leather is genuine and the finish is perfect. Lots of card slots.' }
  ],
  15: [
    { name: 'Anjali D.', rating: 5, date: 'March 16, 2026', text: 'Very stylish sunglasses. They provide great UV protection.' }
  ],
  16: [
    { name: 'Vineet K.', rating: 4, date: 'March 10, 2026', text: 'Comfortable cap with a classic design. Highly durable.' }
  ],
  4: [
    { name: 'Anik P.', rating: 5, date: 'March 18, 2026', text: 'This bag is very spacious and the material is water-resistant. Perfect for travel.' }
  ],
  17: [
    { name: 'Sarthak G.', rating: 4, date: 'March 15, 2026', text: 'Love the reflective strip and the USB charging port. Very practical for commuting.' }
  ],
  18: [
    { name: 'Tina M.', rating: 5, date: 'March 22, 2026', text: 'Skybags never disappoints. The wheels are smooth and the handle is sturdy.' }
  ],
  19: [
    { name: 'Rohan X.', rating: 5, date: 'March 20, 2026', text: 'Huge capacity! This trolley bag is perfect for long international trips.' }
  ]
};

function renderStarIcons(value) {
  const rating = Math.max(0, Math.min(5, Number(value) || 0));
  const full = Math.floor(rating);
  const empty = 5 - full;
  return `${'<i class="fa-solid fa-star" aria-hidden="true"></i>'.repeat(full)}${'<i class="fa-regular fa-star" aria-hidden="true"></i>'.repeat(empty)}`;
}

function getReviews(productId) {
  const key = String(productId || '1');
  const numericKey = Number(key);
  const storedReviews = JSON.parse(localStorage.getItem(`reviews_${key}`) || '[]');
  const defaultReviews = DEFAULT_REVIEWS[key] || DEFAULT_REVIEWS[numericKey] || [];
  return [...defaultReviews, ...storedReviews];
}

function saveReview(productId, review) {
  const key = String(productId || '1');
  const reviews = JSON.parse(localStorage.getItem(`reviews_${key}`) || '[]');
  reviews.push({
    ...review,
    date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
  });
  localStorage.setItem(`reviews_${key}`, JSON.stringify(reviews));
}

function getProductIdFromUrl() {
  const raw = new URLSearchParams(window.location.search).get('id');
  if (!raw) return '1';
  return decodeURIComponent(raw);
}

function renderReviews() {
  const productId = getProductIdFromUrl();
  const reviewsList = document.getElementById('reviews-list');
  
  if (!reviewsList) return;

  const reviews = getReviews(productId);
  
  if (reviews.length === 0) {
    reviewsList.innerHTML = '<div style="text-align:center;padding:40px;color:var(--gray);">No reviews yet. Be the first to review!</div>';
    return;
  }

  reviewsList.innerHTML = reviews.reverse().map(r => `
    <div class="review-card">
      <div class="review-header">
        <div class="reviewer-avatar">${r.name.split(' ').map(n=>n[0]).join('')}</div>
        <div>
          <div class="reviewer-name">${r.name}</div>
          <div class="review-date">${r.date} · <span style="color:#ffc107">${renderStarIcons(r.rating)}</span></div>
        </div>
      </div>
      <p class="review-text">${r.text}</p>
    </div>
  `).join('');

  // Update average rating and reviews count in header
  updateProductMetrics(productId, reviews);
}

function updateProductMetrics(productId, reviews) {
  const totalReviews = reviews.length;
  const avgRating = totalReviews > 0 ? (reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews).toFixed(1) : 0;
  
  const ratingEl = document.querySelector('.detail-rate');
  if (ratingEl) {
    ratingEl.innerHTML = `
      <span style="color:#ffc107;font-size:1.1rem;">${renderStarIcons(avgRating)}</span>
      <span style="font-weight:700;">${avgRating}</span>
      <span style="color:var(--gray);font-size:.875rem;">(${totalReviews} reviews)</span>
    `;
  }
}

function initReviewForm() {
  const form = document.getElementById('product-review-form');
  const toggleBtn = document.getElementById('toggle-review-form');
  const formWrapper = document.getElementById('review-form-wrapper');

  if (toggleBtn && formWrapper) {
    toggleBtn.addEventListener('click', () => {
      const isHidden = formWrapper.style.display === 'none';
      formWrapper.style.display = isHidden ? 'block' : 'none';
      toggleBtn.textContent = isHidden ? 'Cancel' : 'Write a Review';
    });
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const productId = getProductIdFromUrl();
      const selectedRating = form.querySelector('input[name="rating"]:checked');
      if (!selectedRating) {
        if (window.showToast) showToast('Please choose a rating', 'error');
        return;
      }
      const rating = parseInt(selectedRating.value, 10);
      const name = document.getElementById('review-name').value;
      const text = document.getElementById('review-comment').value;

      saveReview(productId, { name, rating, text });
      
      // Reset form
      form.reset();
      formWrapper.style.display = 'none';
      toggleBtn.textContent = 'Write a Review';
      
      // Notify user
      if (window.showToast) {
        showToast('Review posted successfully!');
      }

      // Re-render
      renderReviews();
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderReviews();
  initReviewForm();
});
