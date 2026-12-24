import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('hero rotates and selects dishes, and can be paused', () => {
  render(<App />);
  const dish = (name) => screen.getByRole('button', { name, pressed: true });

  fireEvent.animationEnd(screen.getByTestId('hero-progress'));
  expect(dish('Masak Lemak Cili Api')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Ikan Bakar' }));
  expect(dish('Ikan Bakar')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Jeda animasi lauk' }));
  expect(screen.getByTestId('hero-progress')).toHaveStyle({ animationPlayState: 'paused' });
});

test('menu shows the dishes of the selected category', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Asam Pedas Ikan Tenggiri' })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Sayur & Ulam' }));
  expect(screen.getByRole('heading', { name: 'Sayur Lodeh' })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Asam Pedas Ikan Tenggiri' })).not.toBeInTheDocument();
});

test('renders kopitiam heading', () => {
  render(<App />);
  const heading = screen.getAllByText(/Kopitiam/i);
  expect(heading.length).toBeGreaterThan(0);
});
