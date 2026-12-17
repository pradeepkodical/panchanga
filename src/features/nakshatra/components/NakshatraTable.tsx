import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { NAKSHATRAS } from '../data';

export function NakshatraTable() {
  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-[#eee6e0] bg-white">
      <Table>
        <caption className="sr-only">The 27 nakshatras</caption>
        <TableHeader className="bg-[#fff1e8] [&_th]:font-bold [&_th]:text-[#9a451c]">
          <TableRow className="hover:bg-transparent">
            <TableHead>Number</TableHead>
            <TableHead>Name</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody className="[&_tr:nth-child(even)]:bg-[#fbfaf7]">
          {NAKSHATRAS.map((n) => (
            <TableRow key={n.number}>
              <TableCell>{n.number}</TableCell>
              <TableCell>{n.name}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
