import React from "react";

const StudentPagination = () => {
  return (
    <div className="pagination">
      <button>{"<"}</button>
      <button className="active">1</button>
      <button>2</button>
      <button>3</button>
      <button>4</button>
      <button>{">"}</button>
    </div>
  );
};

export default StudentPagination;
