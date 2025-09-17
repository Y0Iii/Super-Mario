// This file initializes the application, sets up event listeners, and manages the overall functionality of the site.

document.addEventListener('DOMContentLoaded', () => {
    const postForm = document.getElementById('post-form');
    const postFeed = document.getElementById('post-feed');

    postForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const formData = new FormData(postForm);
        const postContent = formData.get('content');
        const postImage = formData.get('image');

        if (postContent || postImage) {
            createPost(postContent, postImage);
            postForm.reset();
        }
    });

    function createPost(content, image) {
        const postElement = document.createElement('div');
        postElement.classList.add('post');

        if (image) {
            const imgElement = document.createElement('img');
            imgElement.src = URL.createObjectURL(image);
            imgElement.alt = 'Post Image';
            postElement.appendChild(imgElement);
        }

        if (content) {
            const contentElement = document.createElement('p');
            contentElement.textContent = content;
            postElement.appendChild(contentElement);
        }

        postFeed.prepend(postElement);
    }
});