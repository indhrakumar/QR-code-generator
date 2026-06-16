import { useState } from "react";

export const QrCode = () => {
  const [dummy, setDummy] = useState("");
  const [loading, setLoading] = useState(false);
  const [qrData, setQrData] = useState("");
  const [qrSize, setQrSize] = useState("150");
  async function generateQR() {
    setLoading(true);
    try {
      const url = `https://api.qrserver.com/v1/create-qr-code/?size=${qrSize}x${qrSize}&data=${encodeURIComponent(qrData)}`;
      setDummy(url);
    } catch (error) {
      console.error("Error generate QR code", error);
    } finally {
      setLoading(false);
    }
  }
  function downloadQR() {
    fetch(dummy)
      .then((response) => response.blob())
      .then((blob) => {
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "QR_Code.png";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      })
      .catch((error) => {
        console.error("Error downloading QR Code", error);
      });
  }
  return (
    <div className=" bg-black text-white w-full h-screen flex flex-col items-center justify-center">
      <h1 className="text-3xl md:text-4xl text-cyan-300 border-b border-b-cyan-300 py-2 mb-8 uppercase font-bold italic">
        QR Code Generator
      </h1>
      {loading && (
        <p className="italic text-gray-500 tracking-widest">
          Please wait........
        </p>
      )}
      {dummy && (
        <img
          src={dummy}
          className="p-1.25  h-75 w-75 rounded-xl bg-white shadow-[0_0_15px_white] mb-10"
        />
      )}
      <div className="flex flex-col gap-3 md:w-[60%] px-12 py-8">
        <label
          htmlFor="dataInput"
          className="italic text-cyan-400 font-semibold">
          Data for QR Code
        </label>
        <input
          type="text"
          id="dataInput"
          value={qrData}
          onChange={(e) => setQrData(e.target.value)}
          className=" flex-1  outline-none px-3 py-1 border border-cyan-500 rounded-lg"
          placeholder="Enter Data for QR Code"
        />

        <label
          htmlFor="sizeInput"
          className="italic text-cyan-400 font-semibold">
          Size of QR code
        </label>
        <input
          type="text"
          id="sizeInput"
          value={qrSize}
          onChange={(e) => setQrSize(e.target.value)}
          className="flex-1 outline-none px-3 py-1 border border-cyan-500 rounded-lg"
          placeholder="Size of image"
        />

        <div className="flex items-center justify-center gap-7 mt-5">
          <button
            onClick={generateQR}
            disabled={loading}
            className="px-4 py-2 bg-green-600 rounded-2xl text-black font-bold">
            Generate QR Code
          </button>
          <button
            onClick={downloadQR}
            className="px-4 py-2 bg-cyan-500 rounded-2xl text-black font-bold">
            Download QR Code
          </button>
        </div>
      </div>
      <p className="text-sm italic">
        Designed by{" "}
        <a
          href="https://indhrakumar.github.io/indhar"
          className="text-cyan-300 text-xl font-semibold tracking-wider not-italic">
          Indhra kumar
        </a>{" "}
      </p>
    </div>
  );
};
