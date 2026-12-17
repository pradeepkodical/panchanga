import { Link, type ErrorComponentProps } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';

function ErrorMessage({ message }: { message: string }) {
  return (
    <div role="alert" className="mx-auto mt-32 flex max-w-md flex-col items-center gap-4 text-center">
      <h1 className="text-2xl font-bold">Oops</h1>
      <p>{message}</p>
      <Button nativeButton={false} render={<Link to="/" />}>
        Back to home
      </Button>
    </div>
  );
}

export function NotFound() {
  return <ErrorMessage message="This page does not exist." />;
}

export function RouteError({ error }: ErrorComponentProps) {
  return <ErrorMessage message={error instanceof Error ? error.message : 'Something went wrong.'} />;
}
