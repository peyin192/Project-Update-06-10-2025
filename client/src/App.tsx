import React from "react";
// import { Routes, Route, Navigate, Router } from "react-router-dom";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/layout";
import StatisticPage from "./page/statisticPage";
import CategoryPage from "./page/categoryPage";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
// import Header from "./homePage/components/Header";
// import Navbar from "./homePage/components/Navbar";
// import Banner from "./homePage/components/Banner";
// import Categories from "./homePage/components/Categories";
// import ProductList from "./homePage/components/ProductList";
// import SaleProducts from "./homePage/components/SaleProducts";
// import Footer from "./homePage/components/Footer";
import Signin from "./resign_login/signin";
import Login from "./resign_login/login";
class App extends React.Component {
  render() {
    return (
      <Routes>
  {/* Auth routes - không nằm trong Layout */}
  <Route path="/login" element={<Login />} />
  <Route path="/signin" element={<Signin />} />

  {/* Layout cho các trang chính */}
  <Route path="/" element={<Layout />}>
    <Route index element={<Navigate to="/statistic" replace />} />
    <Route path="statistic" element={<StatisticPage />} />
    <Route path="category" element={<CategoryPage />} />
    <Route path="product" element={<div>productPage</div>} />
  </Route>

  {/* 404 fallback */}
  <Route path="*" element={<div>404 Not Found</div>} />
</Routes>
      // <div>
      //   <Header />
      //   <Navbar />
      //   <Banner />
      //   <Categories />
      //   <ProductList />
      //   <SaleProducts />
      //   <Footer />
      // </div>

      

    );
  }
}

export default App;
