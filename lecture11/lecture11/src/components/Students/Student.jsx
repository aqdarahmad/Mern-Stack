import './Student.css';

export default function Student({ student }) {
  return (
    <div className="student-card">
      <div><span className="label">ID:</span> {student.id}</div>
      <div><span className="label">Name:</span> {student.name}</div>
      <div><span className="label">Age:</span> {student.age}</div>
      <div><span className="label">University:</span> {student.univ}</div>
    </div>
  );
}
