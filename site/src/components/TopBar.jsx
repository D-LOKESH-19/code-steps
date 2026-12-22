import { Link } from "react-router-dom";
import ConnectMenu from "./ConnectMenu.jsx";
import useVisitorCount from "../hooks/useVisitorCount.js";

export default function TopBar() {
  const visitors = useVisitorCount();
  return (
    <header className="topbar">
      <Link to="/" className="brand"><span className="logo" aria-hidden="true">{"</>"}</span> Coding Lessons</Link>
        <nav aria-label="Sites">
          <Link to="/hackerrank">HackerRank</Link>
          <Link to="/leetcode">LeetCode</Link>
          <Link to="/handson">Hands-on</Link>
        </nav>
        {visitors !== null && (
          <span className="visitors glass" title="Students who have visited">
            <span className="vdot" aria-hidden="true" />
            <strong>{visitors.toLocaleString()}</strong> {visitors === 1 ? "visitor" : "visitors"}
          </span>
        )}
        <ConnectMenu />
    </header>
  );
}
