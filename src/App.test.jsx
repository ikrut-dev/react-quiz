import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the first quiz question and its answers', () => {
  render(<App />);
  expect(screen.getByText(/Какого цвета небо/)).toBeInTheDocument();
  expect(screen.getByText('Синий')).toBeInTheDocument();
});
