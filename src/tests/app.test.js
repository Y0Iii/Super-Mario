import { render, screen } from '@testing-library/react';
import App from '../js/app';

test('renders the app without crashing', () => {
  render(<App />);
  const linkElement = screen.getByText(/welcome to the social web/i);
  expect(linkElement).toBeInTheDocument();
});

test('displays posts correctly', () => {
  const mockPosts = [
    { id: 1, content: 'First post!', image: 'image1.jpg' },
    { id: 2, content: 'Second post!', image: 'image2.jpg' },
  ];
  
  render(<App posts={mockPosts} />);
  
  const firstPost = screen.getByText(/First post!/i);
  const secondPost = screen.getByText(/Second post!/i);
  
  expect(firstPost).toBeInTheDocument();
  expect(secondPost).toBeInTheDocument();
});