function createElement(tag, attributes = {}, ...children) {
    const element = document.createElement(tag);
    Object.entries(attributes).forEach(([key, value]) => {
        element.setAttribute(key, value);
    });
    children.forEach(child => {
        if (typeof child === 'string') {
            element.appendChild(document.createTextNode(child));
        } else {
            element.appendChild(child);
        }
    });
    return element;
}

function appendChildren(parent, ...children) {
    children.forEach(child => {
        parent.appendChild(child);
    });
}

function updateContent(element, content) {
    element.innerHTML = content;
}

export { createElement, appendChildren, updateContent };