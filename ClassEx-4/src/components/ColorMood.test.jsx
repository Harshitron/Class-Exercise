import { render, screen, fireEvent } from '@testing-library/react';
import ColorMood from './ColorMood';
import { describe, it, expect } from 'vitest';

describe('ColorMood Component', () => {
  it('renders the component correctly', () => {
    render(<ColorMood />);
    
    // Check if main elements are present
    expect(screen.getByTestId('color-mood')).toBeInTheDocument();
    expect(screen.getByTestId('color-box')).toBeInTheDocument();
    expect(screen.getByTestId('mood-text')).toBeInTheDocument();
    expect(screen.getByTestId('change-button')).toBeInTheDocument();
  });

  it('displays initial color and mood', () => {
    render(<ColorMood />);
    
    const moodText = screen.getByTestId('mood-text');
    const colorBox = screen.getByTestId('color-box');
    
    // Check initial mood text
    expect(moodText).toHaveTextContent('Current Mood: Energetic');
    // Check initial color
    expect(colorBox).toHaveStyle({ backgroundColor: '#FF6B6B' });
  });

  it('changes color and mood when button is clicked', () => {
    render(<ColorMood />);
    
    const button = screen.getByTestId('change-button');
    const moodText = screen.getByTestId('mood-text');
    const colorBox = screen.getByTestId('color-box');
    
    // Click the button
    fireEvent.click(button);
    
    // Check if mood changed to the second item
    expect(moodText).toHaveTextContent('Current Mood: Calm');
    expect(colorBox).toHaveStyle({ backgroundColor: '#4ECDC4' });
  });

  it('cycles through all colors and returns to first', () => {
    render(<ColorMood />);
    
    const button = screen.getByTestId('change-button');
    const moodText = screen.getByTestId('mood-text');
    
    // Click through all colors
    fireEvent.click(button); // To Calm
    fireEvent.click(button); // To Happy
    fireEvent.click(button); // To Neutral
    fireEvent.click(button); // To Creative
    fireEvent.click(button); // Back to Energetic
    
    // Should be back to the first mood
    expect(moodText).toHaveTextContent('Current Mood: Energetic');
  });
});