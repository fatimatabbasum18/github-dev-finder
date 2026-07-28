function getUser() {
    const username = document.getElementById('username').value.trim();
    const profile = document.getElementById('profile');
    
    // Validate input
    if (!username) {
        profile.innerHTML = `
            <div class="error">
                <div class="error-icon">⚠️</div>
                Please enter a GitHub username
            </div>
        `;
        return;
    }
    
    // Show loading state
    profile.innerHTML = `
        <div class="loading">
            <div class="loading-spinner"></div>
            <div>Fetching user data...</div>
        </div>
    `;
    
    fetch(`https://api.github.com/users/${username}`)
        .then((response) => {
            if (!response.ok) {
                if (response.status === 404) {
                    throw new Error('User not found');
                } else if (response.status === 403) {
                    throw new Error('API rate limit exceeded. Please try again later.');
                } else if (response.status === 429) {
                    throw new Error('Too many requests. Please wait a moment.');
                }
                throw new Error(`Error ${response.status}: ${response.statusText}`);
            }
            return response.json();
        })
        .then((user) => {
            // Build profile card
            profile.innerHTML = `
                <div class="profile-card">
                    <div class="profile-header">
                        <div class="profile-avatar-wrapper">
                            <img class="profile-avatar" src="${user.avatar_url}" alt="${user.login}'s avatar">
                            <div class="online-status"></div>
                        </div>
                        <div class="profile-info">
                            <h2>${user.name || user.login}</h2>
                            <div class="profile-handle">${user.login}</div>
                        </div>
                    </div>
                    
                    <div class="profile-bio">
                        ${user.bio ? user.bio : '<span class="no-bio">✨ This developer hasn\'t added a bio yet</span>'}
                    </div>
                    
                    <div class="profile-stats">
                        <div class="stat-item">
                            <span class="stat-value">${user.public_repos || 0}</span>
                            <span class="stat-label">Repositories</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-value">${user.followers || 0}</span>
                            <span class="stat-label">Followers</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-value">${user.following || 0}</span>
                            <span class="stat-label">Following</span>
                        </div>
                    </div>
                    
                    <div class="profile-links">
                        <a href="https://github.com/${user.login}" target="_blank" class="profile-link">
                            <span>🐙</span> View GitHub Profile
                        </a>
                        ${user.blog ? `
                            <a href="${user.blog}" target="_blank" class="profile-link profile-link-secondary">
                                <span>🔗</span> Visit Website
                            </a>
                        ` : ''}
                    </div>
                </div>
            `;
        })
        .catch((error) => {
            profile.innerHTML = `
                <div class="error">
                    <div class="error-icon">❌</div>
                    ${error.message}
                </div>
            `;
            console.error('Fetch error:', error);
        });
}

// Add Enter key support
document.addEventListener('DOMContentLoaded', function() {
    const input = document.getElementById('username');
    input.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            getUser();
        }
    });
    
    // Auto-focus on input
    input.focus();
});