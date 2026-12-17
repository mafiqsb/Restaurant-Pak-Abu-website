import { render, screen } from '@testing-library/react';
import App from './App';

test('renders kopitiam heading', () => {
  render(<App />);
  const heading = screen.getAllByText(/Kopitiam/i);
  expect(heading.length).toBeGreaterThan(0);
});
