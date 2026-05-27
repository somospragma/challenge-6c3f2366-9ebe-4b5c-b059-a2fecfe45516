import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import AnimatedComponent from '../src/components/AnimatedComponent';

test('renders AnimatedComponent', () => {
  render(<AnimatedComponent />);
  const button = screen.getByText(/Animar/i);
  expect(button).toBeInTheDocument();
});