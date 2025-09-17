document.addEventListener('DOMContentLoaded', () => {
    const postInput = document.getElementById('post-content');
    const imageInput = document.getElementById('post-image');
    const submitBtn = document.getElementById('submit-post');
    const postsContainer = document.getElementById('posts-container');

    const STORAGE_KEY = 'social_posts_v1';

    function loadPosts() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            return raw ? JSON.parse(raw) : [];
        } catch (e) {
            console.error('Failed to load posts', e);
            return [];
        }
    }

    function savePosts(posts) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
        } catch (e) {
            console.error('Failed to save posts', e);
        }
    }

    function renderPosts() {
        const posts = loadPosts().slice().reverse(); // newest first
        postsContainer.innerHTML = '';
        if (posts.length === 0) {
            postsContainer.innerHTML = '<p>No posts yet.</p>';
            return;
        }
        posts.forEach(post => {
            const card = document.createElement('article');
            card.className = 'post-card';
            card.dataset.id = post.id;
            const time = new Date(post.createdAt).toLocaleString();
            const html = `
                <div class="post-meta"><span class="post-time">${time}</span></div>
                <button class="delete-btn" data-id="${post.id}" aria-label="Delete post">Delete</button>
                <p class="post-text">${escapeHtml(post.content)}</p>
                ${post.imageData ? `<img class="post-image" src="${post.imageData}" alt="post image">` : ''}
            `;
            card.innerHTML = html;
            postsContainer.appendChild(card);
        });
    }

    function escapeHtml(str = '') {
        return str
            .replaceAll('&', '&amp;')
            .replaceAll('<', '&lt;')
            .replaceAll('>', '&gt;')
            .replaceAll('"', '&quot;')
            .replaceAll("'", '&#039;');
    }

    function addPost(content, imageData) {
        const posts = loadPosts();
        posts.push({
            id: Date.now(),
            content: content.trim(),
            imageData: imageData || null,
            createdAt: new Date().toISOString()
        });
        savePosts(posts);
        renderPosts();
    }

    function readImageAsDataURL(file) {
        return new Promise((resolve, reject) => {
            if (!file) return resolve(null);
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    }

    submitBtn.addEventListener('click', async () => {
        const text = postInput.value || '';
        const file = imageInput.files && imageInput.files[0];
        if (!text.trim() && !file) {
            alert('Enter text or choose an image.');
            return;
        }
        submitBtn.disabled = true;
        try {
            const imgData = await readImageAsDataURL(file);
            addPost(text, imgData);
            postInput.value = '';
            imageInput.value = '';
        } catch (e) {
            console.error('Error adding post', e);
            alert('Failed to add post.');
        } finally {
            submitBtn.disabled = false;
        }
    });

    // allow Enter key to post when focused in the text input
    postInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            submitBtn.click();
        }
    });

    // Delete with confirmation (event delegation)
    postsContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('.delete-btn');
        if (!btn) return;
        const id = Number(btn.dataset.id);
        if (!id) return;
        // simple confirmation dialog
        const ok = confirm('Delete this post? This action cannot be undone.');
        if (!ok) return;
        // disable button to prevent double clicks
        btn.disabled = true;
        try {
            const posts = loadPosts();
            const remaining = posts.filter(p => p.id !== id);
            savePosts(remaining);
            renderPosts();
        } catch (err) {
            console.error('Failed to delete post', err);
            alert('Could not delete the post.');
            btn.disabled = false;
        }
    });

    renderPosts();
});