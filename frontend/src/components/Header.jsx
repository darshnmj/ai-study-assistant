
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="header">
      <h2>AI Study Assistant</h2>

      <nav className="navigation">
        <Link to="/">Home</Link>
        <Link to="/documents">Documents</Link>
        <Link to="/upload">Upload PDF</Link>
      </nav>
    </header>
  );
}
