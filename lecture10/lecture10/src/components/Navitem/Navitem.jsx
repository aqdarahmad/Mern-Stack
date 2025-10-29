export default function Navitem({ title, link }) {
  function handleClick() {
    window.location.href = link;
  }

  return <li onClick={handleClick} style={{ cursor: "pointer" }}>{title}</li>;
}
