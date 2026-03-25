// Mock Movie Database
const movies = [
    {
        id: 1,
        title: "Interstellar Horizon",
        poster: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=800",
        rating: 4.8,
        desc: "A group of explorers make use of a newly discovered wormhole to surpass the limitations on human space travel.",
        reviews: [
            { author: "Commander Shepard", content: "Visually stunning! The zero-g scenes were incredibly realistic." }
        ]
    },
    {
        id: 2,
        title: "Neon Genesis Syndicate",
        poster: "https://images.unsplash.com/photo-1605806616949-1e87b487cb2a?auto=format&fit=crop&q=80&w=800",
        rating: 4.5,
        desc: "In a cyberpunk metropolis, a rogue AI begins rewriting the laws of physics.",
        reviews: [
            { author: "Deckard99", content: "Perfect blend of action and philosophical sci-fi." }
        ]
    },
    {
        id: 3,
        title: "Chronos Paradox",
        poster: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
        rating: 4.2,
        desc: "Temporal agents race against time to fix anomalies in the spacetime continuum.",
        reviews: []
    },
    {
        id: 4,
        title: "Quantum State",
        poster: "https://images.unsplash.com/photo-1614729939124-03290b5609ce?auto=format&fit=crop&q=80&w=800",
        rating: 4.9,
        desc: "A physicist discovers a localized distortion where gravity acts in reverse.",
        reviews: [
            { author: "SciFiNerd", content: "The antigravity effects are exactly what I wanted!" }
        ]
    },
    {
        id: 5,
        title: "Void Drifters",
        poster: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&q=80&w=800",
        rating: 3.8,
        desc: "Scavengers operating in the hazardous rings of a gas giant find an alien artifact.",
        reviews: []
    },
    {
        id: 6,
        title: "Cybermind",
        poster: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
        rating: 4.1,
        desc: "Uploading human consciousness leads to a new evolutionary state... and a new threat.",
        reviews: []
    }
];

let currentMovieId = null;

// DOM Elements
const movieGrid = document.getElementById('movie-grid');
const modalOverlay = document.getElementById('review-modal');
const closeModal = document.getElementById('close-modal');
const modalTitle = document.getElementById('modal-title');
const modalPoster = document.getElementById('modal-poster');
const modalDesc = document.getElementById('modal-desc');
const reviewList = document.getElementById('review-list');
const reviewForm = document.getElementById('review-form');
const stars = document.querySelectorAll('#rating-stars i');
const currentRatingText = document.getElementById('current-rating');

// Render movie cards
function renderMovies() {
    movieGrid.innerHTML = '';
    movies.forEach(movie => {
        const card = document.createElement('div');
        card.className = 'movie-card';
        card.innerHTML = `
            <div class="poster-wrapper">
                <div class="rating-badge"><i class="fas fa-star"></i> ${movie.rating}</div>
                <img src="${movie.poster}" alt="${movie.title}" class="movie-poster">
            </div>
            <div class="card-info">
                <h3 class="movie-title orbitron-text">${movie.title}</h3>
                <button class="neon-btn" onclick="openModal(${movie.id})">Analyze / Rate</button>
            </div>
        `;
        movieGrid.appendChild(card);
    });
}

// Open modal with movie details
window.openModal = function(id) {
    const movie = movies.find(m => m.id === id);
    if (!movie) return;

    currentMovieId = id;
    modalTitle.textContent = movie.title;
    modalPoster.src = movie.poster;
    modalDesc.textContent = movie.desc;
    
    // Reset stars
    updateStarUI(Math.round(movie.rating));
    
    renderReviews(movie);
    
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

// Close Modal
closeModal.addEventListener('click', () => {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// Render Reviews for current movie
function renderReviews(movie) {
    reviewList.innerHTML = '';
    if (movie.reviews.length === 0) {
        reviewList.innerHTML = '<p style="color:var(--text-muted); italic">No transmissions found. Be the first to broadcast.</p>';
        return;
    }

    movie.reviews.forEach(review => {
        const div = document.createElement('div');
        div.className = 'review-item';
        div.innerHTML = `
            <div class="review-author">Transmission from: ${review.author}</div>
            <div class="review-content">"${review.content}"</div>
        `;
        reviewList.appendChild(div);
    });
    
    // Auto scroll to bottom
    reviewList.scrollTop = reviewList.scrollHeight;
}

// Handle new review submission
reviewForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const authorInput = document.getElementById('reviewer-name');
    const textInput = document.getElementById('review-text');
    
    if(!authorInput.value.trim() || !textInput.value.trim()) return;

    const movie = movies.find(m => m.id === currentMovieId);
    if(movie) {
        movie.reviews.push({
            author: authorInput.value,
            content: textInput.value
        });
        
        // Reset form and re-render reviews
        authorInput.value = '';
        textInput.value = '';
        renderReviews(movie);
    }
});

// Interactive Star Logic
stars.forEach((star, index) => {
    // Hover effect
    star.addEventListener('mouseover', () => {
        updateStarUI(index + 1);
    });
    
    // Click to rate
    star.addEventListener('click', () => {
        const value = index + 1;
        const movie = movies.find(m => m.id === currentMovieId);
        if(movie) {
            // Simple mock logic: average out old rating with new rating
            const oldRating = movie.rating;
            movie.rating = ((oldRating * 2) + value) / 3; 
            movie.rating = parseFloat(movie.rating.toFixed(1));
            
            updateStarUI(value);
            currentRatingText.innerHTML = `${value}/5 <span style="font-size:0.8rem;color:var(--neon-cyan)">(Transmitted)</span>`;
            
            // Re-render main grid to update badge
            renderMovies();
        }
    });
});

// Mouse leave stars container -> reset to current movie rating
document.getElementById('rating-stars').addEventListener('mouseleave', () => {
    const movie = movies.find(m => m.id === currentMovieId);
    if(movie) {
        updateStarUI(Math.round(movie.rating));
        currentRatingText.textContent = `${movie.rating}/5 (Avg)`;
    }
});

function updateStarUI(value) {
    stars.forEach((s, i) => {
        if (i < value) {
            s.classList.add('active');
            s.classList.add('fas');
            s.classList.remove('far'); // Just in case using solid/regular variations
        } else {
            s.classList.remove('active');
            // Can optionally switch to empty star classes if included in FontAwesome
        }
    });
}

// Initial render
document.addEventListener('DOMContentLoaded', () => {
    renderMovies();
});
