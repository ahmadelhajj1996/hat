import Button from "../components/forms/Button";
import {
  Plus,
  Users,
  Send,
  ShoppingCart,
  Receipt,
  Filter,
  Coins,
} from "lucide-react";
import Breadcrumbs from "../components/sections/Breadcrumbs";
import Statistics from "../components/Statistics";
import { useNavigate } from "react-router-dom";
import useHome from "../hooks/Data/useHome";
import { useState } from "react";
import PaymentSummaryCard from "../components/sections/PaymentSummaryCard";

function Home() {
  const navigate = useNavigate();
  const { data } = useHome();
  console.log("", data);

  const [period, setPeriod] = useState("daily");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const options = [
    { label: "Daily", value: "daily" },
    { label: "Weekly", value: "weekly" },
    { label: "Monthly", value: "monthly" },
    { label: "Yearly", value: "yearly" },
  ];

  const handleReset = () => {
    setPeriod("daily");
    setDateFrom("");
    setDateTo("");
  };

  return (
    <>
      <Breadcrumbs title={"Dashbord"} show={false} />
      <div className=" mt-18 flex flex-col gap-y-10 md:ms-18    ">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <Button
            className=" gradient-bg col-span-2 sm:col-span-1  rounded-md py-8 flex justify-start gap-x-2 ps-4 font-semibold text-[14px] "
            title={"Add Purchase RFQ"}
            Icon={Plus}
            onClick={() => navigate("/rfqs", { state: { openAdd: true } })}
          />
          <Button
            className=" gradient-bg col-span-2 sm:col-span-1  rounded-md py-8 flex justify-start gap-x-2 ps-4 font-semibold text-[14px] "
            title={"Add Supplier"}
            Icon={Plus}
            onClick={() => navigate("/suppliers", { state: { openAdd: true } })}
          />
          {/* <Button
            className=" gradient-bg col-span-2 sm:col-span-1  rounded-md py-8 flex justify-start gap-x-2 ps-4 font-semibold text-[14px] "
            title={"Add Customer"}
            Icon={Plus}
            onClick={() => navigate("/customers", { state: { openAdd: true } })}
          /> */}
          <Button
            className=" gradient-bg col-span-2 sm:col-span-1  rounded-md py-8 flex justify-start gap-x-2 ps-4 font-semibold text-[14px] "
            title={"Add Employee"}
            Icon={Plus}
            onClick={() => navigate("/employees", { state: { openAdd: true } })}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 ">
          <Statistics
            items={[
              {
                icon: Send,
                title: data?.total_purchase_rfqs,
                description: "Total Purchase RFQs ",
                type: "info",
              },
              {
                icon: Send,
                title: data?.total_sales_rfqs,
                description: "Total Sale RFQs",
                type: "success",
              },
              {
                icon: ShoppingCart,
                title: data?.total_purchase_orders,
                description: "Total Purchase Orders ",
                type: "warning",
              },
              {
                icon: ShoppingCart,
                title: data?.total_sales_orders,
                description: "Total Sale Orders",
                type: "danger",
              },
            ]}
          />
        </div>

        <div className=" bg-white p-8  app-bordered rounded-lg">
          <div className="grid grid-cols-4 gap-4">
            <PaymentSummaryCard
              title="Invoice Payments"
              color="sky"
              headerIcon={Receipt}
              totalIcon={Coins}
              totalValue={0}
              currency="AED"
              breakdown={[
                { label: "Cash", value: 500 },
                { label: "Bank", value: 500 },
              ]}
              filterProps={{
                icon: Filter,
                title: "Filters",
                options: options,
                value: period,
                onChange: setPeriod,
                dateFrom,
                dateTo,
                onDateFromChange: setDateFrom,
                onDateToChange: setDateTo,
                onReset: handleReset,
              }}
            />
            <PaymentSummaryCard
              title="Purchase Payments"
              color="yellow"
              headerIcon={Receipt}
              totalIcon={Coins}
              totalValue={0}
              currency="AED"
              breakdown={[
                { label: "Cash", value: 500 },
                { label: "Bank", value: 500 },
              ]}
              filterProps={{
                icon: Filter,
                title: "Filters",
                options: options,
                value: period,
                onChange: setPeriod,
                dateFrom,
                dateTo,
                onDateFromChange: setDateFrom,
                onDateToChange: setDateTo,
                onReset: handleReset,
              }}
            />
            <PaymentSummaryCard
              title="Flow in"
              color="green"
              headerIcon={Receipt}
              totalIcon={Coins}
              totalValue={0}
              currency="AED"
              breakdown={[
                { label: "Cash", value: 500 },
                { label: "Bank", value: 500 },
              ]}
              filterProps={{
                icon: Filter,
                title: "Filters",
                options: options,
                value: period,
                onChange: setPeriod,
                dateFrom,
                dateTo,
                onDateFromChange: setDateFrom,
                onDateToChange: setDateTo,
                onReset: handleReset,
              }}
            />
            <PaymentSummaryCard
              title="Flow out"
              color="rose"
              headerIcon={Receipt}
              totalIcon={Coins}
              totalValue={0}
              currency="AED"
              breakdown={[
                { label: "Cash", value: 500 },
                { label: "Bank", value: 500 },
              ]}
              filterProps={{
                icon: Filter,
                title: "Filters",
                options: options,
                value: period,
                onChange: setPeriod,
                dateFrom,
                dateTo,
                onDateFromChange: setDateFrom,
                onDateToChange: setDateTo,
                onReset: handleReset,
              }}
            />
          </div>
          <div className="grid grid-cols-4 gap-4 mt-4">
            <div className=" app-bordered p-6 rounded-lg font-semibold flex flex-col gap-y-2 bg-gray-50">
              <span className=" tracking-wider font-bold">Opening Cash</span>
              <div className=" flex gap-x-2 items-end text-lg">
                <span className=" text-sky-600 text-2xl font-bold tracking-wider scale-y-105 ">
                  1078356.08{" "}
                </span>
                <span className=" tracking-wider text-gray-600 font-semibold text-sm">
                  AED
                </span>
              </div>
            </div>
            <div className=" app-bordered p-6 rounded-lg font-semibold flex flex-col gap-y-2 bg-gray-50">
              <span className=" tracking-wider font-bold"> Cash Sales</span>
              <div className=" flex gap-x-2 items-end text-lg">
                <span className=" text-sky-600 text-2xl font-bold tracking-wider scale-y-105 ">
                  0.00{" "}
                </span>
                <span className=" tracking-wider text-gray-600 font-semibold text-sm">
                  AED
                </span>
              </div>
            </div>
            <div className=" app-bordered p-6 rounded-lg font-semibold flex flex-col gap-y-2 bg-gray-50">
              <span className=" tracking-wider font-bold"> Cash Purchase</span>
              <div className=" flex gap-x-2 items-end text-lg">
                <span className=" text-sky-600 text-2xl font-bold tracking-wider scale-y-105 ">
                  0.00{" "}
                </span>
                <span className=" tracking-wider text-gray-600 font-semibold text-sm">
                  AED
                </span>
              </div>
            </div>
            <div className=" app-bordered p-6 rounded-lg font-semibold flex flex-col gap-y-2 bg-gray-50">
              <span className=" tracking-wider font-bold">Closing Cash</span>
              <div className=" flex gap-x-2 items-end text-lg">
                <span className=" text-sky-600 text-2xl font-bold tracking-wider scale-y-105 ">
                  1078356.08{" "}
                </span>
                <span className=" tracking-wider text-gray-600 font-semibold text-sm">
                  AED
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className=" p-8 app-bordered rounded-lg flex flex-col gap-y-8 ">
          <div className="flex flex-col gap-y-4">
            <h1 className=" text-xl font-semibold text-sky-600 tracking-wide">
              Sale Quotation Actions
            </h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 ">
              <Statistics
                iconcolor="text-sky-500"
                items={[
                  {
                    icon: Send,
                    title: 8,
                    description: "waiting to create ",
                    type: "white",
                  },
                  {
                    icon: Send,
                    title: 8,
                    description: "expired",
                    type: "white",
                  },
                  {
                    icon: ShoppingCart,
                    title: 8,
                    description: "approved by customers ",
                    type: "white",
                  },
                  {
                    icon: ShoppingCart,
                    title: 8,
                    description: "rejected by customers",
                    type: "white",
                  },
                ]}
              />
            </div>
          </div>

          <div className="flex flex-col gap-y-4">
            <h1 className=" text-xl font-semibold text-sky-600 tracking-wide">
              Sale order Actions
            </h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 ">
              <Statistics
                iconcolor="text-sky-500"
                items={[
                  {
                    icon: Send,
                    title: data?.total_pending_quotations,
                    description: "waiting to create ",
                    type: "white",
                  },
                  {
                    icon: Send,
                    title: data?.total_expired_quotations,
                    description: "expired",
                    type: "white",
                  },
                  {
                    icon: ShoppingCart,
                    title: data?.total_approved_quotations,
                    description: "approved by customers ",
                    type: "white",
                  },
                  {
                    icon: ShoppingCart,
                    title: data?.total_converted_quotations,
                    description: "converted by customers",
                    type: "white",
                  },
                ]}
              />
            </div>
          </div>
          <div className="flex flex-col gap-y-4">
            <h1 className=" text-xl font-semibold text-sky-600 tracking-wide">
              Purchase Quotation Actions
            </h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 ">
              <Statistics
                iconcolor="text-sky-500"
                items={[
                  {
                    icon: Send,
                    title: data?.purchase_pending_quotations,
                    description: "waiting to approve",
                    type: "white",
                  },
                  {
                    icon: Send,
                    title: data?.purchase_expired_quotations,
                    description: "expired",
                    type: "white",
                  },
                  {
                    icon: ShoppingCart,
                    title: data?.purchase_converted_quotations,
                    description: "converted",
                    type: "white",
                  },
                ]}
              />
            </div>
          </div>

          <div className="flex flex-col gap-y-4">
            <h1 className=" text-xl font-semibold text-sky-600 tracking-wide">
              Purchase order Summary
            </h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 ">
              <Statistics
                iconcolor="text-sky-500"
                items={[
                  {
                    icon: Send,
                    title: data?.approved,
                    description: "Approved ",
                    type: "white",
                  },
                  {
                    icon: Send,
                    title: data?.partially_received,
                    description: "expired",
                    type: "white",
                  },
                  {
                    icon: ShoppingCart,
                    title: data?.received,
                    description: "approved by customers ",
                    type: "white",
                  },
                ]}
              />
            </div>
          </div>
          <div className="flex flex-col gap-y-4">
            <h1 className=" text-xl font-semibold text-sky-600 tracking-wide">
              Sale order Summary
            </h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 ">
              <Statistics
                iconcolor="text-sky-500"
                items={[
                  {
                    icon: Send,
                    title: data?.approved,
                    description: "Approved ",
                    type: "white",
                  },
                  {
                    icon: Send,
                    title: data?.partially_received,
                    description: "expired",
                    type: "white",
                  },
                  {
                    icon: ShoppingCart,
                    title: data?.received,
                    description: "approved by customers ",
                    type: "white",
                  },
                ]}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
