// import { Toaster} from "sooner";
import {BrowserRouter, Routes, Route} from "react-router-dom";
import HomePage from "./pages/HomePage.jsx";
import UserLogin from "./pages/UserLogin.jsx";
import LibrarianLogin from "./pages/LibrarianLogin.jsx";
// import NotFound from "./pages/NotFound.jsx";
import UserProfile from "./pages/userProfile.jsx";
import BookPage from "./pages/BookPage.jsx";
import BookDetail from "./components/BookDetail.jsx";
import EditBook from "./components/EditBook.jsx";
import AddBook from "./components/AddBook.jsx";
import BorrowList from "./pages/BorrowList.jsx";
import ReturnList from "./pages/ReturnList.jsx";
import ManageLoan from "./pages/manageLoan.jsx";
import FilterBook from "./components/FilterSearch.jsx";
import FilterSearch from "./components/FilterSearch.jsx";
import ManageUsers from "./pages/ManageUsers.jsx";




function App() {
  

  return (
    <>
    {/* <Toaster/> */}
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={<HomePage />}
          />

          {/* <Route
            path="/users"
            element={<UserLogin/>}
          /> */}
          <Route path="users" element={<UserLogin />} />
          {/* <Route path="users/register" element={<UserLogin />} /> */}
          {/* <Route path="/users/login" element={<UserLogin mode="login" />} />
          <Route path="/users/register" element={<UserLogin mode="register" />} /> */}
            <Route path="librarian" element={<LibrarianLogin />} />
          {/* <Route
            path="*"
            element={<NotFound />}
          /> */}
           
          <Route path="/profile" element={<UserProfile />} />
          <Route path="/books" element={<BookPage />} />
          <Route path="/books/:id" element={<BookDetail />} />
          <Route path="/books/edit/:id" element={<EditBook />} />
          <Route path="/add-book" element={<AddBook />} />
          <Route path="/borrow" element={<BorrowList />} />
          <Route path="/return" element={<ReturnList />} />
          <Route path="/manageLoan" element={<ManageLoan />} />
          <Route path="/filter" element={<FilterSearch />} />
          <Route path="/users/:id" element={<ManageUsers />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App;
