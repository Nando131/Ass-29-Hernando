import { Table, Button } from "antd";
import { useRouter } from "next/router";

const students = [
  { id: 1, name: "Hernando Alvoro", major: "RPL", grade: "10" },
  { id: 2, name: "Keren", major: "TKJ", grade: "11" },
  { id: 3, name: "Makanan", major: "DKV", grade: "12" },
];

export default function StudentList() {
  const router = useRouter();

  const columns = [
    { title: "ID", dataIndex: "id", key: "id" },
    { title: "Name", dataIndex: "name", key: "name" },
    { title: "Major", dataIndex: "major", key: "major" },
    { title: "Grade", dataIndex: "grade", key: "grade" },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Button type="primary" onClick={() => router.push(`/students/${record.id}`)}>
          View Detail
        </Button>
      ),
    },
  ];

  return (
    <div style={{ padding: "40px" }}>
      <h1>Student List</h1>
      <Table
        columns={columns}
        dataSource={students}
        rowKey="id"
        bordered
        pagination={false}
      />
    </div>
  );
}
