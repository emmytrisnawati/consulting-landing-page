import { Metadata } from 'next';
import ErrorPages from '@/components/ui/ErrorPages';

export const metadata: Metadata = {
  title: '404 - Not Found'
};

export default function NotFound() {
  return (
    <ErrorPages
      code="404"
      title="We are sorry, but the page you requested was not found"
    />
  );
}
