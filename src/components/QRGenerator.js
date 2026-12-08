import React, { useState } from 'react';
import { QRCodeCanvas } from 'qrcode.react';

const QRGenerator = () => {
  const [qrValue, setQrValue] = useState('');
  const [file, setFile] = useState(null);

  const handleGenerate = () => {
    if (file) {
      const fileURL = URL.createObjectURL(file);
      setQrValue(fileURL);
    }
  };

  return (
    <div style={{ marginTop: '40px' }}>
      <h2>QR Generator</h2>
      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
        style={{ marginBottom: '10px' }}
      />
      <br />
      <button onClick={handleGenerate}>Generate QR</button>
      <div style={{ marginTop: '20px' }}>
        {qrValue && (
          <>
            <QRCodeCanvas value={qrValue} size={200} />
            <p style={{ wordBreak: 'break-all' }}>{qrValue}</p>
          </>
        )}
      </div>
    </div>
  );
};

export default QRGenerator;
