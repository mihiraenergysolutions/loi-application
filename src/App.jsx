import React, { useRef, useState } from 'react';
import SignatureCanvas from 'react-signature-canvas';

export default function App() {
  const sigRef = useRef(null);

  const [category, setCategory] = useState('Client');
  const [name, setName] = useState('');
  const [keyName, setKeyName] = useState(0);
  const [designation, setDesignation] = useState('');
  const [signatures, setSignatures] = useState([]);

  const saveSignature = () => {
    if (!name || !designation) {
      alert('Please enter name and designation');
      return;
    }

    if (sigRef.current.isEmpty()) {
      alert('Please sign before adding');
      return;
    }

    const canvas = sigRef.current.getCanvas();
    const ctx = canvas.getContext('2d');

    ctx.globalCompositeOperation = 'destination-over';
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const image = canvas.toDataURL('image/png');

    setSignatures((prev) => [
      ...prev,
      {
        category,
        name,
        designation,
        image,
        date: new Date().toLocaleString(),
      },
    ]);

    sigRef.current.clear();
    setName('');
    setKeyName(prev => prev + 1);
    setDesignation('');
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>LOI Signatures</h1>

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        style={styles.select}
      >
        <option value="Client">Client Signature</option>
        <option value="Mihira">Mihira Signature</option>
      </select>

      <input
        placeholder="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={styles.input}
      />

      <input
        placeholder="Designation"
        value={designation}
        onChange={(e) => setDesignation(e.target.value)}
        style={styles.input}
      />

      {/* Signature Box */}
      <div style={styles.signatureWrapper}>
        <SignatureCanvas
          key={keyName}
          ref={sigRef}
          penColor="black"
          backgroundColor="white"
          canvasProps={{
            width: 600,
            height: 250,
            style: styles.canvas,
          }}
        />
      </div>

      <div style={styles.buttonRow}>
        <button onClick={() => sigRef.current.clear()} style={styles.clear}>
          Clear
        </button>
        <button onClick={saveSignature} style={styles.save}>
          Add Signature
        </button>
      </div>

      <div style={styles.count}>Total Signatures: {signatures.length}</div>

      {/* Preview */}
      {signatures.map((sig, i) => (
        <div key={i} style={styles.card}>
          <strong>{sig.category}</strong>
          <div>{sig.name}</div>
          <div>{sig.designation}</div>
          <img src={sig.image} alt="sig" style={styles.preview} />
        </div>
      ))}
    </div>
  );
}

const styles = {
  page: {
    maxWidth: 720,
    margin: '0 auto',
    padding: 20,
    fontFamily: 'system-ui',
    touchAction: 'manipulation',
  },
  title: {
    textAlign: 'center',
    fontSize: 28,
    marginBottom: 20,
  },
  select: {
    width: '100%',
    padding: 16,
    fontSize: 18,
    marginBottom: 12,
  },
  input: {
    width: '100%',
    padding: 16,
    fontSize: 18,
    marginBottom: 12,
  },
  signatureWrapper: {
    border: '2px solid #000',
    borderRadius: 6,
    marginBottom: 12,
    touchAction: 'none', // 🚫 disable scroll while signing
  },
  canvas: {
    width: '100%',
    height: 250,
  },
  buttonRow: {
    display: 'flex',
    gap: 12,
    marginBottom: 20,
  },
  clear: {
    flex: 1,
    padding: 18,
    fontSize: 18,
    background: '#ccc',
    border: 'none',
  },
  save: {
    flex: 2,
    padding: 18,
    fontSize: 18,
    background: '#2e7d32',
    color: '#fff',
    border: 'none',
  },
  count: {
    textAlign: 'center',
    fontSize: 16,
    marginBottom: 10,
  },
  card: {
    border: '1px solid #ddd',
    padding: 12,
    marginBottom: 10,
  },
  preview: {
    width: 220,
    marginTop: 6,
  },
};
