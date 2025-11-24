import {BrowserRouter, Routes, Route} from "react-router-dom";
import HomePage from "./pages/HomePage.jsx";
import UserLogin from "./pages/UserLogin.jsx";
import LibrarianLogin from "./pages/LibrarianLogin.jsx";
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
import MainLayout from "./pages/MainLayout.jsx";





function App() {
  

  return (
    <>
    {/* <Toaster/> */}
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <HomePage />
              }
          />
          <Route path="users" element={
                <UserLogin />
            } />
            <Route path="librarian" element={
                <LibrarianLogin />
              } />
          <Route path="/profile" element={
            <MainLayout>
                <UserProfile />
              </MainLayout>
            } />
          <Route path="/books" element={
            <MainLayout>
                <BookPage />
              </MainLayout>
            } />
          <Route path="/books/:id" element={
            <MainLayout>
                <BookDetail />
              </MainLayout>
            } />
          <Route path="/books/edit/:id" element={
            <MainLayout>
                <EditBook />
              </MainLayout>
            } />
          <Route path="/add-book" element={
            <MainLayout>
                <AddBook />
              </MainLayout>
            } />
          <Route path="/borrow" element={
            <MainLayout>
               <BorrowList />
              </MainLayout>
            } />
          <Route path="/return" element={
            <MainLayout>
                <ReturnList />
              </MainLayout>
            } />
          <Route path="/manageLoan" element={
            <MainLayout>
                <ManageLoan />
              </MainLayout>
            } />
          <Route path="/filter" element={
            <MainLayout>
                <FilterSearch />
              </MainLayout>
            } />
          <Route path="/users/:id" element={
            <MainLayout>
                <ManageUsers />
              </MainLayout>
            } />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App;
