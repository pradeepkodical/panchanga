import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { TITHIS } from '../data';

export function TithiTable() {
  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-[#eee6e0] bg-white">
      <Table>
        <caption className="sr-only">The 30 tithis of a lunar month</caption>
        <TableHeader className="bg-[#fff1e8] [&_th]:font-bold [&_th]:text-[#9a451c]">
          <TableRow className="hover:bg-transparent">
            <TableHead>Number</TableHead>
            <TableHead>Phase</TableHead>
            <TableHead>Tithi</TableHead>
            <TableHead>Traditional beliefs and practices</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody className="[&_tr:nth-child(even)]:bg-[#fbfaf7]">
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
