import React from "react";
import Header from "../components/Header";


const MainLayout = ({ children }) => {
  return (
    <div>
      <Header />
      <main>{children}</main> {/* Đây là nơi route con render */}

    </div>
  );
};
// const MainLayout = ({ children }) => {
//   return (
//     <div>
//       <Header />
//       <main className="main-layout-content" >{children}</main>
//     </div>
//   );
// };
// const MainLayout = ({ children }) => {
//   return (
//     <div>
//       <Header />
//       <main style={{ marginTop: "200px" }}>
//         {children}
//       </main>
//     </div>
//   );
// };


export default MainLayout;
