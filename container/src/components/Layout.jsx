import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";
import LayoutBox from "./LayoutBox";

const Layout = () => {
    return (
        <>
            <div className="layout">
                <Header />
                <LayoutBox>
                    <Outlet />
                </LayoutBox>
                <Footer />
            </div>

        </>
    );
}

export default Layout;