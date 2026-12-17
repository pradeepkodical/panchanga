import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { TITHIS } from '../data';

export function TithiTable() {
  return (
    <div className="my-6 overflow-hidden rounded-lg bg-white shadow-[0_0_20px_rgba(0,0,0,0.15)]">
      <Table>
        <caption className="sr-only">The 30 tithis of a lunar month</caption>
        <TableHeader className="bg-brand [&_th]:text-white">
          <TableRow className="hover:bg-transparent">
            <TableHead>Number</TableHead>
            <TableHead>Phase</TableHead>
            <TableHead>Tithi</TableHead>
            <TableHead>Notes</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody className="[&_tr:nth-child(even)]:bg-neutral-100">
          {TITHIS.map((t) => (
            <TableRow key={t.number}>
              <TableCell>{t.number}</TableCell>
              <TableCell>{t.paksha}</TableCell>
              <TableCell>{t.name}</TableCell>
              <TableCell className="whitespace-normal">{t.description}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
