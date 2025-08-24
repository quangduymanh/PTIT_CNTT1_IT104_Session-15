import React from "react";
import "../stype/StudentList.css";
import AddStudentButton from "./AddStudentButton";
import StudentToolbar from "./StudentToolbar";
import StudentPagination from "./StudentPagination";

const students = [
  { id: 1, code: "SV001", name: "Nguyễn Văn A", dob: "21/12/2023", email: "nva@gmail.com", status: "active" },
  { id: 2, code: "SV002", name: "Nguyễn Thị B", dob: "21/11/2022", email: "ntb@gmail.com", status: "inactive" },
];

const StudentList = () => {
  return (
    <div className="student-manager">
      <h2>Quản lý sinh viên</h2>

      <AddStudentButton />

      <StudentToolbar />

      <table>
        <thead>
          <tr>
            <th>STT</th>
            <th>Mã sinh viên</th>
            <th>Tên sinh viên</th>
            <th>Ngày sinh</th>
            <th>Email</th>
            <th>Trạng thái</th>
            <th>Chức năng</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s, index) => (
            <tr key={s.id}>
              <td>{index + 1}</td>
              <td>{s.code}</td>
              <td>{s.name}</td>
              <td>{s.dob}</td>
              <td>{s.email}</td>
              <td>
                {s.status === "active" ? (
                  <span className="status active">Đang hoạt động</span>
                ) : (
                  <span className="status inactive">Ngừng hoạt động</span>
                )}
              </td>
              <td>
                <button className="btn-warning">Chặn</button>
                <button className="btn-edit">Sửa</button>
                <button className="btn-delete">Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <StudentPagination />
    </div>
  );
};

export default StudentList;
