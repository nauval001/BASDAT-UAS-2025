import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function PengadaanAdd() {
  const [vendor, setVendor] = useState([]);
  const [barang, setBarang] = useState([]);
  const [keranjang, setKeranjang] = useState([]);
  const [selectedVendor, setSelectedVendor] = useState("");

  const navigate = useNavigate();

  const [ppn, setPPN] = useState(11);
  const [subtotal, setSubtotal] = useState(0);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    fetch("http://localhost:5000/vendor")
      .then((res) => res.json())
      .then((data) => setVendor(data));

    fetch("http://localhost:5000/barang")
      .then((res) => res.json())
      .then((data) => setBarang(data));
  }, []);

  const addToCart = (item) => {
    const exist = keranjang.find((i) => i.idbarang === item.idbarang);

    if (exist) return;

    setKeranjang([
      ...keranjang,
      { ...item, jumlah: 1, sub_total: item.harga },
    ]);
  };

  const updateJumlah = (idbarang, jumlah) => {
    const updated = keranjang.map((item) =>
      item.idbarang === idbarang
        ? { ...item, jumlah, sub_total: jumlah * item.harga }
        : item
    );

    setKeranjang(updated);

    const newSubtotal = updated.reduce((sum, i) => sum + i.sub_total, 0);
    setSubtotal(newSubtotal);

    const ppnValue = Math.round(newSubtotal * (ppn / 100));
    setTotal(newSubtotal + ppnValue);
  };

  const handleSimpan = async () => {
    if (!selectedVendor) return alert("Pilih vendor!");

    const body = {
      iduser: 1,
      idvendor: selectedVendor,
      status: "1",
      subtotal_nilai: subtotal,
      ppn: Math.round(subtotal * (ppn / 100)),
      total_nilai: total,
    };

    const res = await fetch("http://localhost:5000/pengadaan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const result = await res.json();

    const idpengadaan = result.idpengadaan;

    // kirim detail
    for (const item of keranjang) {
      await fetch(`http://localhost:5000/pengadaan/${idpengadaan}/detail`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          idbarang: item.idbarang,
          jumlah: item.jumlah,
          harga_satuan: item.harga,
          sub_total: item.sub_total,
        }),
      });
    }

    alert("Pengadaan berhasil!");
    navigate(`/pengadaan/detail/${idpengadaan}`);
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Tambah Pengadaan</h2>

      <div className="grid grid-cols-2 gap-6">
        
        {/* FORM SEBELAH KIRI */}
        <div className="bg-white shadow p-4 rounded-lg">
          <h3 className="font-bold mb-3">Informasi Pengadaan</h3>

          <label className="block mb-2">Vendor</label>
          <select
            className="border rounded p-2 w-full"
            onChange={(e) => setSelectedVendor(e.target.value)}
          >
            <option value="">Pilih Vendor...</option>
            {vendor.map((v) => (
              <option key={v.idvendor} value={v.idvendor}>
                {v.nama_vendor}
              </option>
            ))}
          </select>

          <div className="mt-4">
            <label>PPN (%)</label>
            <input
              type="number"
              className="border p-2 w-full rounded"
              value={ppn}
              onChange={(e) => setPPN(parseInt(e.target.value))}
            />
          </div>
        </div>

        {/* PILIH BARANG */}
        <div className="bg-white shadow p-4 rounded-lg">
          <h3 className="font-bold mb-3">Pilih Barang</h3>

          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="p-2 text-left">Nama</th>
                <th className="p-2 text-left">Harga</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {barang.map((b) => (
                <tr key={b.idbarang} className="border-b">
                  <td className="p-2">{b.nama}</td>
                  <td className="p-2">{b.harga}</td>
                  <td className="p-2">
                    <button
                      className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
                      onClick={() => addToCart(b)}
                    >
                      Tambah
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>

      {/* KERANJANG */}
      <div className="bg-white shadow p-4 rounded-lg mt-6">
        <h3 className="font-bold mb-3">Keranjang Barang</h3>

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
            {keranjang.map((item) => (
              <tr key={item.idbarang}>
                <td className="p-2">{item.nama}</td>
                <td className="p-2">{item.harga}</td>
                <td className="p-2">
                  <input
                    type="number"
                    min="1"
                    className="border p-1 w-20 text-center"
                    value={item.jumlah}
                    onChange={(e) =>
                      updateJumlah(item.idbarang, parseInt(e.target.value))
                    }
                  />
                </td>
                <td className="p-2 font-bold">{item.sub_total}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="text-right mt-4">
          <div>Subtotal: {subtotal}</div>
          <div>PPN: {Math.round(subtotal * (ppn / 100))}</div>
          <div className="font-bold text-lg">Total: {total}</div>

          <button
            onClick={handleSimpan}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded mt-4"
          >
            Simpan Pengadaan
          </button>
        </div>
      </div>
    </div>
  );
}
