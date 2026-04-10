import React from 'react';
import '../Styles/proofs.css';
import { FaRegCalendarAlt, FaDownload } from 'react-icons/fa';
import { MdMenu } from 'react-icons/md';

function ProofComp() {
  const paymentProofs = [
    { year: 2021, file: '/payment-proofs-2021.pdf' },
    { year: 2022, file: '/payment-proofs-2022.pdf' },
    { year: 2023, file: '/payment-proofs-2023.pdf' },
    { year: 2024, file: '/payment-proofs-2024.pdf' },
    { year: 2025, file: '/payment-proofs-2025.pdf' },
    { year: 2026, file: '/payment-proofs-2026.pdf' },
  ];

  return (
    <div className="prof">
      <h2>Project Brochers</h2>

      <div className="brochers">
        <div className="in-prof">
          <FaRegCalendarAlt className="mycal" />
          <h3>Digital Documentation Project Brouchers</h3>
          <a
            href="/Digital Documentation Work Details.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="down"
          >
            <FaDownload className="mydo" />
            <p>Download</p>
          </a>
        </div>

        <div className="in-prof">
          <FaRegCalendarAlt className="mycal" />
          <h3>Records Management Project Brouchers</h3>
          <a
            href="/Records Management Work Details.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="down"
          >
            <FaDownload className="mydo" />
            <p>Download</p>
          </a>
        </div>
      </div>

      <h2>Payment Proofs</h2>

      <div className="brochers">
        {paymentProofs.map((item, index) => (
          <div className="in-prof" key={index}>
            <FaRegCalendarAlt className="mycal" />
            <h3>Payment Proofs of {item.year}</h3>
            <a
              href={item.file}
              target="_blank"
              rel="noopener noreferrer"
              className="down"
            >
              <MdMenu className="mydo" />
              <p>View</p>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProofComp;