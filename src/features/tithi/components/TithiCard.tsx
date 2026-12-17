import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { assetUrl } from '@/lib/config';
import type { Tithi } from '../schema';

export function TithiCard({ tithi }: { tithi: Tithi }) {
  return (
    <Card className="w-full max-w-[250px] shrink-0 gap-2 rounded-[22px] border border-[#eee6e0] pt-0 shadow-[0_14px_36px_rgba(67,38,20,0.05)] ring-0">
      <img
        src={assetUrl(tithi.illustration)}
        alt={`Illustration for ${tithi.name}`}
        className="aspect-square w-full rounded-t-[22px] object-cover"
      />
      <CardHeader>
        <CardTitle>{tithi.name}</CardTitle>
        <CardDescription>{tithi.paksha} Paksha</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="mb-2 text-center text-xs font-semibold">Traditional beliefs and practices</p>
        <p className="text-center text-sm">{tithi.description}</p>
        <p className="mt-2 text-center text-xs text-muted-foreground">These are cultural beliefs, not scientific predictions or medical advice.</p>
      </CardContent>
    </Card>
  );
}
