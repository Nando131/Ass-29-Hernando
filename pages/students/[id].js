import { Card, Button } from "antd";
import { useRouter } from "next/router";

const students = [
  { id: 1, name: "Hernando Alvoro", major: "RPL", grade: "10", age: 15 },
  { id: 2, name: "Keren", major: "TKJ", grade: "11", age: 16 },
  { id: 3, name: "Makanan", major: "DKV", grade: "12", age: 17 },
];

export default function StudentDetail() {
  const router = useRouter();
  const { id } = router.query;

  const student = students.find((s) => s.id === parseInt(id));

  if (!student) {
    return (
      <div style={{ textAlign: "center", marginTop: "100px" }}>
        <h2>Student Not Found</h2>
        <Button type="default" onClick={() => router.push("/students")}>
          Back to List
        </Button>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "80px" }}>
      <Card
        title={`Student Detail - ${student.name}`}
        bordered={true}
        style={{ width: 400, textAlign: "left" }}
      >
        <p><strong>ID:</strong> {student.id}</p>
        <p><strong>Name:</strong> {student.name}</p>
        <p><strong>Major:</strong> {student.major}</p>
        <p><strong>Grade:</strong> {student.grade}</p>
        <p><strong>Age:</strong> {student.age}</p>

        <Button type="primary" onClick={() => router.back()}>
          Back
        </Button>
      </Card>
    </div>
  );
}
