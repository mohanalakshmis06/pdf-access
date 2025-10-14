import { useState } from 'react';

function App() {
  const [files, setFiles] = useState([]);

  const handleFileChange = (e) => {
    setFiles([...e.target.files]);
  };

  const handleUpload = async () => {
    const formData = new FormData();
    files.forEach((file) => formData.append('pdfs', file));

    const res = await fetch('http://localhost:5000/upload', {
      method: 'POST',
      body: formData,
    });
    const data = await res.json();
    console.log(data);
    alert('Files analyzed successfully!');
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>PDF Accessibility Checker</h1>
      <input type="file" multiple accept="application/pdf" onChange={handleFileChange} />
      <button onClick={handleUpload}>Check Accessibility</button>
    </div>
  );
}

export default App;
