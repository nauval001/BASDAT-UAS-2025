import { useEffect, useState } from "react";

export default function PengadaanList() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/pengadaan")
      .then(res => res.json())
      .then(data => setData(data));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Daftar Pengadaan Barang</h2>

      <div className="bg-white shadow rounded-lg p-5">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="p-3 text-left">Vendor</th>
              <th className="p-3 text-left">User</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Subtotal</th>
              <th className="p-3 text-left">PPN</th>
              <th className="p-3 text-left">Total</th>
              <th className="p-3 text-left">Tanggal</th>
            </tr>
          </thead>

          <tbody>
            {data.map((row) => (
              <tr key={row.idpengadaan} className="border-b hover:bg-gray-100">
                <td className="p-3">{row.nama_vendor}</td>
                <td className="p-3">{row.username}</td>
                <td className="p-3">{row.status}</td>
                <td className="p-3">{row.subtotal_nilai}</td>
                <td className="p-3">{row.ppn}</td>
                <td className="p-3 font-bold">{row.total_nilai}</td>
                <td className="p-3">{row.timestamp?.split("T")[0]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
