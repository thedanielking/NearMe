
import Widget from "./Components/Widget";
import SideBar from "./Components/SideBar";
import NavBar from "./Components/NavBar";
import Featured from "./Components/Featured";
import Chart from "./Components/Chart";
import List from "./Components/list";
import useApi from "../hooks/useApi";
// import { useState } from "react";



function AdminHomePage() {
    const {data: rows} = useApi("/businesses?_limit=10")
    // const [open, setOpen] = useState(false);

    return (
        <div className="flex">

            <SideBar />    

            <div className="flex-6">

                <NavBar />

                <div className="p-5 space-y-20">

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                        <Widget type="users" />
                        <Widget type="businesses" />
                        <Widget type="earnings" />
                        <Widget type="balance" />
                    </div>

                    <div className="flex flex-col gap-10 lg:flex-row shadow-md ">
                        <Featured />
                        <Chart title="Total Sales (Revenue)" aspect={2/1} />
                    </div>

                    <div className="space-y-3 mt-70 lg:mt-20">
                        <h2 className="text-lg text-[var(--clr--secondary--100)] font-semibold">Latest Transactions</h2>
                        <List rows={rows} />                        
                    </div>

                </div>

            </div>
        </div>
    )
}

export default AdminHomePage
