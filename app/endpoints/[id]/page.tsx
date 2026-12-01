import { Suspense } from 'react';
import EndpointDetails from './endpoint-details';

async function Details({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <EndpointDetails id={id} />;
}

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<p className="p-8 text-slate-400">Loading...</p>}>
      <Details params={params} />
    </Suspense>
  );
}
