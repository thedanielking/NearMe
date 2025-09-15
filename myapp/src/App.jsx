import { lazy, Suspense } from "react";
import {BrowserRouter, Navigate, Route, Routes} from "react-router-dom"
import { BusinessProvider } from "./context/BusinessContext"

import Profile from "./components/Profile";
import Review from "./components/Review";
import Contact from "./components/Contact";
import SpinnerFullPage from "./components/SpinnerFullPage";
import SelectedCategory from "./components/SelectedCategory";
import { userForm, productForm } from "./formData";
import { userProductForm, userFormdata } from "./userformData";


// code splitting pages
const Homepage = lazy(()=> import("./pages/Homepage"))
const Explore = lazy(()=> import("./pages/Explore"))
const AboutUs = lazy(()=> import("./pages/AboutUs"))
const ContactUs = lazy(()=> import("./pages/ContactUs"))
const Shop = lazy(()=> import("./pages/Shop"))
const PageNotFound = lazy(()=> import("./pages/PageNotFound"))
const Login = lazy(()=> import("./pages/Login"))
const Register = lazy(()=> import("./pages/Register"))


//admin dashboard
const Dashboard = lazy(()=> import("./admin/Dashboard"))
const Users = lazy(()=> import("./admin/Users"))
const Businesses = lazy(()=> import("./admin/Products"))
const Single = lazy(()=> import("./admin/Single"))
const New = lazy(()=> import("./admin/New"))

//user dashboard
const UserDashboard = lazy(()=> import("./user/Dashboard"))
const UserProfile = lazy(()=> import("./user/Single"))
const UserBusinesses = lazy(()=> import("./user/Products"))
const UserNew = lazy(()=> import("./user/New"))





function App() {
  return (
    <BusinessProvider>
      <BrowserRouter>
      <Suspense fallback={<SpinnerFullPage />}>
      
      <Routes>
        
      <Route path="/" element={<Homepage />} />
      <Route path="/explore" element={<Explore />}>
        <Route index element={<Navigate replace to="all" />} />
        <Route path=":slug" element={<SelectedCategory />} />
        <Route path=":slug" element={<SelectedCategory />} />
        <Route path=":slug" element={<SelectedCategory />} />
        <Route path=":slug" element={<SelectedCategory />} />
        <Route path=":slug" element={<SelectedCategory />} />
      </Route>
      <Route path="/aboutUs" element={<AboutUs />} />
      <Route path="/contactUs" element={<ContactUs />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path=":id" element={<Shop />} >
      <Route index element={<Navigate replace to="Shop-profile" />} />
        <Route path="Shop-profile" element={<Profile />} />
        <Route path="Shop-review" element={<Review />} />
        <Route path="Shop-contact" element={<Contact />} />
      </Route>


      {/* admin Dasboard */}
      <Route path="/admin" element={<Dashboard />} />
      <Route path="/admin/users" element={<Users />} />
      <Route path="/admin/products" element={<Businesses />} />
      <Route path="/admin/users/:id/" element={<Single />} />
      <Route path="/admin/users/new" element={<New inputs={userForm} title="Add New User" name="users" />} />
      <Route path="/admin/users/:id/edit" element={<New inputs={userForm} title="Edit User" name="users" />} />
      <Route path="/admin/users/:id/product/:productId/edit" element={<New inputs={productForm} title="Edit User Business" name="businesses" />} />
      <Route path="/admin/products/new" element={<New inputs={productForm} title="Add New Business" name="businesses" />} />
      <Route path="/admin/products/:id/:productId/edit" element={<New inputs={productForm} title="Edit Business" name="businesses" />} />

      {/* user Dashboard */}
      <Route path="/user/:id" element={<UserDashboard />} />
      <Route path="/user/:id/profile" element={<UserProfile />} />
      <Route path="/user/:id/products" element={<UserBusinesses />} />
      <Route path="/user/:id/profile/edit" element={<UserNew inputs={userFormdata} title="Edit User" name="users" />} />
      <Route path="/user/:id/profile/:productId/edit" element={<UserNew inputs={userProductForm} title="Edit User Business" name="businesses" />} />
      <Route path="/user/:id/products/:productId/edit" element={<UserNew inputs={userProductForm} title="Edit Business" name="businesses" />} />
      <Route path="/user/:id/products/new" element={<UserNew inputs={userProductForm} title="Add New Business" name="businesses" />} />




      <Route path="*" element={<PageNotFound />} /> 
      </Routes>
      </Suspense>
      </BrowserRouter>
    </BusinessProvider>
  )
}

export default App
