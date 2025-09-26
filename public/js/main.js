// Houston Hidden Gems - Client-side JavaScript

document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Houston Hidden Gems loaded successfully!');
    
    // Initialize all features
    initializeFilterButtons();
    initializeGemCards();
    initializeShareButtons();
    initializeAnimations();
});

// Filter functionality for gem categories
function initializeFilterButtons() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const gemCards = document.querySelectorAll('.gem-card');
    
    if (filterButtons.length === 0) return;
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter gem cards
            gemCards.forEach(card => {
                const cardCategory = card.querySelector('.category').textContent.toLowerCase();
                
                if (category === 'all' || cardCategory === category) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeInUp 0.5s ease forwards';
                } else {
                    card.style.display = 'none';
                }
            });
            
            // Update gems count
            updateGemsCount(category, gemCards);
        });
    });
}

// Update the gems count display
function updateGemsCount(category, gemCards) {
    const visibleCards = Array.from(gemCards).filter(card => {
        if (category === 'all') return true;
        const cardCategory = card.querySelector('.category').textContent.toLowerCase();
        return cardCategory === category;
    });
    
    // You could add a counter display here if needed
    console.log(`Showing ${visibleCards.length} gems in ${category} category`);
}

// Add hover effects and click animations to gem cards
function initializeGemCards() {
    const gemCards = document.querySelectorAll('.gem-card');
    
    gemCards.forEach(card => {
        // Add hover effect
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        // Add click effect
        card.addEventListener('click', function(e) {
            // Add a ripple effect
            const ripple = document.createElement('div');
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(255, 107, 53, 0.3)';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s linear';
            ripple.style.left = e.clientX - this.offsetLeft + 'px';
            ripple.style.top = e.clientY - this.offsetTop + 'px';
            ripple.style.width = ripple.style.height = '20px';
            
            this.style.position = 'relative';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Share functionality
function initializeShareButtons() {
    // Share gem function (called from detail page)
    window.shareGem = function() {
        const gemName = document.querySelector('.gem-header h1')?.textContent || 'Houston Hidden Gem';
        const url = window.location.href;
        
        if (navigator.share) {
            // Use native sharing if available
            navigator.share({
                title: `${gemName} - Houston Hidden Gems`,
                text: `Check out this amazing hidden gem in Houston: ${gemName}`,
                url: url
            }).catch(err => console.log('Error sharing:', err));
        } else {
            // Fallback to copying URL
            copyLink();
            showNotification('Link copied to clipboard! 📋');
        }
    };
    
    // Copy link function
    window.copyLink = function() {
        const url = window.location.href;
        
        if (navigator.clipboard) {
            navigator.clipboard.writeText(url).then(() => {
                showNotification('Link copied to clipboard! 📋');
            }).catch(err => {
                console.log('Error copying:', err);
                fallbackCopyTextToClipboard(url);
            });
        } else {
            fallbackCopyTextToClipboard(url);
        }
    };
}

// Fallback copy function for older browsers
function fallbackCopyTextToClipboard(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.top = '0';
    textArea.style.left = '0';
    textArea.style.position = 'fixed';
    
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
        document.execCommand('copy');
        showNotification('Link copied to clipboard! 📋');
    } catch (err) {
        console.log('Fallback copy failed:', err);
        showNotification('Unable to copy link 😔');
    }
    
    document.body.removeChild(textArea);
}

// Show notification to user
function showNotification(message) {
    // Remove existing notifications
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--space-orange);
        color: white;
        padding: 1rem 2rem;
        border-radius: 2rem;
        box-shadow: 0 5px 20px rgba(255, 107, 53, 0.4);
        z-index: 1000;
        animation: slideInRight 0.3s ease forwards;
        font-weight: 600;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease forwards';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Initialize animations and effects
function initializeAnimations() {
    // Add CSS animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        
        .gem-card {
            animation: fadeInUp 0.6s ease forwards;
        }
        
        .gem-card:nth-child(1) { animation-delay: 0.1s; }
        .gem-card:nth-child(2) { animation-delay: 0.2s; }
        .gem-card:nth-child(3) { animation-delay: 0.3s; }
        .gem-card:nth-child(4) { animation-delay: 0.4s; }
        .gem-card:nth-child(5) { animation-delay: 0.5s; }
        .gem-card:nth-child(6) { animation-delay: 0.6s; }
        .gem-card:nth-child(7) { animation-delay: 0.7s; }
        .gem-card:nth-child(8) { animation-delay: 0.8s; }
    `;
    document.head.appendChild(style);
    
    // Add scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            }
        });
    }, observerOptions);
    
    // Observe all cards and sections
    document.querySelectorAll('.gem-card, .detail-card, .error-card').forEach(el => {
        observer.observe(el);
    });
}

// Search functionality (bonus feature)
function initializeSearch() {
    const searchInput = document.querySelector('#search-input');
    const gemCards = document.querySelectorAll('.gem-card');
    
    if (!searchInput) return;
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        
        gemCards.forEach(card => {
            const name = card.querySelector('h3').textContent.toLowerCase();
            const description = card.querySelector('.gem-description').textContent.toLowerCase();
            const neighborhood = card.querySelector('.neighborhood').textContent.toLowerCase();
            
            if (name.includes(searchTerm) || description.includes(searchTerm) || neighborhood.includes(searchTerm)) {
                card.style.display = 'block';
                card.style.animation = 'fadeInUp 0.3s ease forwards';
            } else {
                card.style.display = 'none';
            }
        });
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add loading states and error handling
window.addEventListener('error', function(e) {
    console.log('Houston, we have a problem:', e.error);
});

// Performance monitoring
if ('performance' in window) {
    window.addEventListener('load', function() {
        const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
        console.log(`🚀 Houston Hidden Gems loaded in ${loadTime}ms`);
    });
}
