import { Users } from "lucide-react";
import Breadcrumbs from "../components/sections/Breadcrumbs";
import Statistics from "../components/Statistics";

function Home() {
  return (
    <>
      <Breadcrumbs title={"Dashbord"} show={false} />
      <div className=" mt-14 flex flex-col gap-y-6 md:ms-18    ">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 ">
          <Statistics
            items={[
              {
                icon: Users,
                title: 8,
                description: "Total ",
                type: "info",
              },
              {
                icon: Users,
                title: 8,
                description: "Total Customers",
                  type: "success",
              },
              {
                icon: Users,
                title: 8,
                description: "Total Customers",
                type: "warning",
              },
              {
                icon: Users,
                title: 8,
                description: "Total Customers",
                type: "danger",
              },
            ]}
          />
        </div>
      </div>
    </>
  );
}

export default Home;
