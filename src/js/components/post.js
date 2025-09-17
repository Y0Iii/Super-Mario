export default class Post {
    constructor(author, content, imageUrl) {
        this.author = author;
        this.content = content;
        this.imageUrl = imageUrl;
        this.timestamp = new Date();
    }

    render() {
        const postElement = document.createElement('div');
        postElement.classList.add('post');

        const authorElement = document.createElement('h3');
        authorElement.textContent = this.author;

        const contentElement = document.createElement('p');
        contentElement.textContent = this.content;

        if (this.imageUrl) {
            const imageElement = document.createElement('img');
            imageElement.src = this.imageUrl;
            imageElement.alt = 'Post image';
            postElement.appendChild(imageElement);
        }

        const timestampElement = document.createElement('span');
        timestampElement.textContent = this.timestamp.toLocaleString();

        postElement.appendChild(authorElement);
        postElement.appendChild(contentElement);
        postElement.appendChild(timestampElement);

        return postElement;
    }
}