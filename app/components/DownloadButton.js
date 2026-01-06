"use client";

export default function DownloadButton() {
  const handleClick = () => {
    window.print();
  };

  return (
    <button className="download-button" type="button" onClick={handleClick}>
      Download PDF
    </button>
  );
}
