import { render, screen } from '@testing-library/react';
import Button from './Button';

describe('Button', () => {
  it('disables the submit button while the form is submitting', () => {
    render(<Button text="Send Message" link="submit" state={{ submitting: true }} />);

    expect(screen.getByRole('button', { name: 'Send Message' })).toBeDisabled();
  });
});
