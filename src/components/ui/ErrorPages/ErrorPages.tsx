import Link from 'next/link';

interface ErrorPagesProps {
	code: string;
	title: string;
}

export default function ErrorPages({ code, title }: ErrorPagesProps) {
  return (
    <section className="m-auto min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-9xl font-extrabold tracking-wider text-accent">
          {code}
        </h1>
        <p className="text-2xl font-semibold uppercase py-4">{title}</p>
        <Link
          className="bg-accent hover:bg-accent-hover font-semibold rounded-lg text-red-50 p-2"
          href="/"
        >
          Home
        </Link>
      </div>
    </section>
  );
}
