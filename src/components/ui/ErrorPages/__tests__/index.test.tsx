import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import ErrorPages from '../ErrorPages';

describe('src/components/elements/ErrorPages', () => {
  test('render correctly', () => {
    const { container } = render(<ErrorPages code="500" title="Internal Server Error" />);
    expect(container).toMatchSnapshot();
  });

  test('renders with default props', () => {
    const { container } = render(<ErrorPages code="500" title="Internal Server Error" />);
    expect(container.querySelector('h1')).toBeInTheDocument();
  });

  test('renders with custom code and title', () => {
    const { getByText } = render(<ErrorPages code="404" title="Not Found" />);
    expect(getByText('404')).toBeInTheDocument();
    expect(getByText('Not Found')).toBeInTheDocument();
  });

  test('renders home link', () => {
    const { getByRole } = render(<ErrorPages code="500" title="Internal Server Error" />);
    const homeLink = getByRole('link', { name: /home/i });
    expect(homeLink).toHaveAttribute('href', '/');
  });
});
