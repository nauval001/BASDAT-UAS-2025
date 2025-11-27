import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function PengadaanDetail() {
  const { id } = useParams();

  const [header, setHeader] = useState({});
  const [detail, setDetail] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:5000/pengadaan`)
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((p) => p.idpengadaan == id);
        setHeader(found);
      });

    fetch(`http://localhost:5000/detail_pengadaan/${id}`)
      .then((res) => res.json())
      .then((data) => setDetail(data));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Detail Pengadaan</h2>

      <div className="bg-white p-4 shadow rounded mb-6">
        <p><b>ID:</b> {header?.idpengadaan}</p>
        <p><b>Vendor:</b> {header?.nama_vendor}</p>
        <p><b>User:</b> {header?.username}</p>
        <p><b>Total:</b> {header?.total_nilai}</p>
        <p><b>Status:</b> {header?.status}</p>
      </div>

      <div className="bg-white p-4 shadow rounded">
        <h3 className="font-bold mb-3">List Barang</h3>

        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="p-2">Barang</th>
              <th className="p-2">Harga</th>
              <th className="p-2">Jumlah</th>
              <th className="p-2">Subtotal</th>
            </tr>
          </thead>

          <tbody>
            {detail.map((d) => (
              <tr key={d.iddetail_pengadaan}>
                <td className="p-2">{d.nama}</td>
                <td className="p-2">{d.harga_satuan}</td>
                <td className="p-2">{d.jumlah}</td>
                <td className="p-2">{d.sub_total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
