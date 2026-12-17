import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { assetUrl } from '@/lib/config';
import type { Tithi } from '../schema';

export function TithiCard({ tithi }: { tithi: Tithi }) {
  return (
    <Card className="w-full max-w-[250px] shrink-0 gap-2 pt-0 shadow-[0_9px_16px_rgb(159_162_191/18%),0_2px_2px_rgb(159_162_191/32%)]">
      <img
        src={assetUrl(tithi.illustration)}
        alt={`Illustration for ${tithi.name}`}
        className="aspect-square w-full rounded-t-xl object-cover"
      />
      <CardHeader>
        <CardTitle>{tithi.name}</CardTitle>
        <CardDescription>{tithi.paksha} Paksha</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-center text-sm">{tithi.description}</p>
      </CardContent>
    </Card>
  );
}
