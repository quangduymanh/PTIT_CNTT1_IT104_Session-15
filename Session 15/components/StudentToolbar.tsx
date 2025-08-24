import React from "react";

const StudentToolbar = () => {
  return (
    <div className="toolbar">
      <div className="toolbar-right">
      <select>
        <option>Sắp xếp theo tuổi</option>
        <option>Tên A-Z</option>
        <option>Tên Z-A</option>
      </select>
      <input type="text" placeholder="Tìm kiếm từ khóa theo tên hoặc email" />
      </div>
    </div>
  );
};

export default StudentToolbar;
