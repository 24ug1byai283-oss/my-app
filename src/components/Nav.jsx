import { NavLink } from "react-router-dom";

const style = ({ isActive }) => ({
  marginRight: 12,
  textDecoration: isActive ? "underline" : "none"
});

export default function Nav() {
  return (
    <nav style={{ padding: 12, borderBottom: "1px solid #ccc" }}>
      <NavLink to="/" style={style}>Home</NavLink>
      <NavLink to="/tasks" style={style}>Tasks</NavLink>
      <NavLink to="/routines" style={style}>Routines</NavLink>
    </nav>
  );
}
