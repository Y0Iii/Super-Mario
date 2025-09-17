const feedContainer = document.getElementById('feed');

export function renderFeed(posts) {
    feedContainer.innerHTML = ''; // Clear existing posts
    posts.forEach(post => {
        const postElement = createPostElement(post);
        feedContainer.appendChild(postElement);
    });
}

function createPostElement(post) {
    const postDiv = document.createElement('div');
    postDiv.className = 'post';

    const img = document.createElement('img');
    img.src = post.imageUrl;
    img.alt = post.caption;

    const caption = document.createElement('p');
    caption.textContent = post.caption;

    postDiv.appendChild(img);
    postDiv.appendChild(caption);

    return postDiv;
}