import { Metadata } from 'next';
import Home from '@/containers/Home';

export const metadata: Metadata = {
  title: 'Home'
};

export default function Page() {
  return <Home />;
}
