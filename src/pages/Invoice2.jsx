import { AppWindowIcon, Map, MessageSquare, Phone } from "lucide-react";
import { useMemo } from "react";
import useInvoice from "../hooks/Data/useInvoice";
import { useTranslation } from "react-i18next";
import { useParams, useLocation } from "react-router-dom";
import { useDownloadInvoicePdf } from "../hooks/Data/useDownloadInvoicePdf";

function Invoice2() {
  const { id } = useParams();
  const location = useLocation();
  const { i18n } = useTranslation();

  const lang = i18n.language;

  const type = useMemo(() => {
    const path = location.pathname;

    if (/^\/sale-orders\/\d+\/invoices$/.test(path)) {
      return "sales";
    }

    if (/^\/purchase-orders\/\d+\/invoices$/.test(path)) {
      return "purchase";
    }

    return null;
  }, [location.pathname]);

  const { data, partner, isFetched } = useInvoice({
    type: type,
    order_id: id,
  });

  const { mutate: downloadPdf, isPending } = useDownloadInvoicePdf();

  const items = useMemo(() => {
    return data?.items;
  }, [data]);

  console.log("", data);

  return (
    <>
      <div className=" relative ">
        <div className="flex justify-end gap-x-4">
          <button
            onClick={() => downloadPdf(1)}
            disabled={isPending}
            className=" px-5 py-1 text-[12px]  md:text-[12px]      rounded-md text-gray-700 bg-white app-bordered cursor-pointer"
          >
            {isPending ? "Generating..." : "Generate PDF"}
          </button>
        </div>
        {isFetched && (
          <div className=" absolute top-0 inset-x-0 mx-auto w-[794px] h-[1234px] bg-white pt-1 pb-3 ">
            <div className=" mx-5 flex items-center justify-between   py-4 border-b-[1px] border-gray-500">
              <img
                src="/src/assets/Logo.png"
                alt="Logo"
                className=" h-10 w-62 object-contain sm:h-12 max-[640px]:w-48"
              />

              <div className=" flex flex-col gap-y-[3px]">
                <div className="contact-item flex items-center gap-1">
                  <Phone className="w-[18px] h-[18px] p-[2px] border border-gray-700 rounded-full flex items-center justify-center" />
                  <span className="text text-[10px] font-bold">
                    +971 50 123 4567
                  </span>
                </div>

                <div className="contact-item flex items-center gap-1">
                  <Map className="w-[18px] h-[18px] p-[2px] border border-gray-700 rounded-full flex items-center justify-center" />
                  <span className="text text-[10px] font-bold">
                    UAE , Ajman, Free Zone
                  </span>
                </div>

                <div className="contact-item flex items-center gap-1">
                  <AppWindowIcon className="w-[18px] h-[18px] p-[2px] border border-gray-700 rounded-full flex items-center justify-center" />
                  <span className="text text-[10px] font-bold">
                    www.automasterpro.com
                  </span>
                </div>

                <div className="contact-item flex items-center gap-1">
                  <MessageSquare className="w-[18px] h-[18px] p-[2px] border border-gray-700 rounded-full flex items-center justify-center" />
                  <span className="text text-[10px] font-bold">
                    info@automasterpro.com
                  </span>
                </div>
              </div>
            </div>
            <div className="mx-5 mt-8 flex justify-between    items-center  ">
              <div className="    p-2  flex flex-col gap-y-2 bg-[#EAEAEA] text-[#065A60] w-[32%]">
                <div className=" flex gap-x-3 items-center text-[11px] sm:text-[13px] font-bold">
                  Billed to
                  <span className="text-[10px] sm:text-[12px]   "></span>
                </div>
                <div className=" flex gap-x-2 items-center text-[11px] sm:text-[13px] font-bold">
                  Client :
                  <span className="text-[10px] sm:text-[12px] font-semibold   ">
                    {partner?.name[lang]}
                  </span>
                </div>
                <div className=" flex gap-x-2 items-center text-[11px] sm:text-[13px] font-bold">
                  Contact :
                  <span className="text-[10px] sm:text-[12px] font-semibold   ">
                    {partner?.phone}
                  </span>
                </div>
                <div className=" flex gap-x-2 items-center text-[11px] sm:text-[13px] font-bold">
                  Location :
                  <span className="text-[10px] sm:text-[12px] font-semibold   ">
                    {partner?.city} , {partner?.country}
                  </span>
                </div>
                <div className=" flex gap-x-2 items-center text-[11px] sm:text-[13px] font-bold">
                  TRN No :
                  <span className="text-[10px] sm:text-[12px] font-semibold   ">
                    -
                  </span>
                </div>
              </div>

              <div className="    px-1 sm:px-2   flex flex-col  gap-y-3 text-[#86AFA9]  ">
                <span className="    text-xl  font-semibold  tracking-wider text-[#0F5349]">
                  TAX INVOICE
                </span>
                <span className="text-[11px] sm:text-[12px] font-bold tracking-widest text-[#114B5F]">
                  TRN: 1234567890121212
                </span>

                <div className="flex flex-col justify-center gap-y-[2px]">
                  <div className="flex gap-x-2 items-center text-[9px] sm:text-[11px] font-semibold text-[#065A60]">
                    Invoice :
                    <span className=" text-[7px] sm:text-[9px] font-semibold flex gap-x-1  text-[#114B5F]">
                      {data?.invoice_number}
                    </span>
                  </div>
                  <div className="flex gap-x-2 items-center text-[9px] sm:text-[11px] font-semibold text-[#065A60]">
                    Date :
                    <span className=" text-[7px] sm:text-[9px] font-semibold flex gap-x-1  text-[#114B5F]">
                      {data?.invoice_date}
                    </span>
                  </div>
                  <div className="flex gap-x-2 items-center text-[9px] sm:text-[11px] font-semibold text-[#065A60]">
                    Payment Method :{" "}
                    <span className="` text-[7px] sm:text-[9px] font-semibold text-[#114B5F] ">
                      Cash Paid
                    </span>
                  </div>
                  <div className="flex gap-x-2 items-center text-[9px] sm:text-[11px] font-semibold text-[#065A60]">
                    Due Date :{" "}
                    <span className=" text-[7px] sm:text-[9px] font-semibold text-[#114B5F]">
                      Due Upon Receipt
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mx-5 mt-8 flex flex-col gap-y-1 flex-1">
              <div className=" grid grid-cols-[repeat(26,minmax(0,1fr))] gap-x-[1px]">
                <span className="col-span-3 text-[12px] sm:text-[14px] font-bold bg-[#82A6A2] text-[#FFFFFF]  px-2 py-1.5  flex  items-center">
                  Products
                </span>
                <span className="col-span-8 text-[12px] sm:text-[14px] font-bold  bg-[#D4D4D4] text-[#065A60]  px-2 py-1.5  flex  items-center">
                  Title
                </span>
                <span className="col-span-2 text-[12px] sm:text-[14px] font-bold bg-[#D4D4D4] text-[#065A60]  px-1 py-1.5  flex justify-center  items-center ">
                  Qty
                </span>
                <span className="col-span-3 text-[12px] sm:text-[14px] font-bold bg-[#D4D4D4] text-[#065A60]  px-1 py-1.5  flex justify-center items-center ">
                  Unit Price
                </span>
                <span className="col-span-3 text-[12px] sm:text-[14px] font-bold bg-[#D4D4D4] text-[#065A60]  px-1 py-1.5  flex justify-center items-center ">
                  Subtotal
                </span>

                <span className="col-span-4 text-[12px] sm:text-[14px] font-bold bg-[#D4D4D4] text-[#065A60]  px-1 py-1.5  flex justify-center items-center ">
                  Tax Amount
                </span>
                <span className="col-span-3 text-[12px] sm:text-[14px] font-bold bg-[#D4D4D4] text-[#065A60]  px-1 py-1.5  flex justify-center items-center ">
                  Total
                </span>
              </div>

              <div className="flex flex-col">
                {items?.map((item) => (
                  <div
                    key={item.id}
                    className=" grid grid-cols-[repeat(26,minmax(0,1fr))] gap-x-[1px]"
                  >
                    <span className="col-span-11 text-[11px] sm:text-[13px] tracking-wider bg-[#FFF5F5] text-[#1E3545] font-medium px-2 py-1.5 flex items-center">
                      {item.product.name[lang]}
                    </span>
                    <span className="col-span-2   text-[11px] sm:text-[13px] tracking-wider bg-[#FFF5F5] text-[#1E3545] font-medium justify-center py-1.5 flex items-center ">
                      {item.quantity}
                    </span>
                    <span className="col-span-3 text-[11px] sm:text-[13px] tracking-wider bg-[#FFF5F5] text-[#1E3545] font-medium justify-center py-1.5 flex items-center ">
                      {item.unit_price}
                    </span>
                    <span className="col-span-3 text-[11px] sm:text-[13px] tracking-wider bg-[#FFF5F5] text-[#1E3545] font-medium justify-center py-1.5 flex items-center ">
                      {item.subtotal}
                    </span>

                    <span className="col-span-4 text-[11px] sm:text-[13px] tracking-wider bg-[#FFF5F5] text-[#1E3545] font-medium justify-center py-1.5 flex items-center ">
                      {item.tax_amount}
                    </span>
                    <span className="col-span-3 text-[11px] sm:text-[13px] tracking-wider bg-[#FFF5F5] text-[#1E3545] font-medium justify-center py-1.5 flex items-center ">
                      {item.total}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-[repeat(26,minmax(0,1fr))] gap-x-[1px]">
                <span className="col-span-3 text-[12px] sm:text-[14px] font-bold bg-[#82A6A2] text-[#FFFFFF]  px-2 py-1.5  flex  items-center">
                  Payment
                </span>
                <span className="col-span-8 text-[12px] sm:text-[14px] font-bold  bg-[#D4D4D4] text-[#065A60]  px-2 py-1.5  flex  items-center">
                  Date
                </span>
                <span className="col-span-3 text-[12px] sm:text-[14px] font-bold bg-[#D4D4D4] text-[#065A60]  px-1 py-1.5  flex justify-center items-center ">
                  Amount
                </span>
                <span className="col-span-4 text-[12px] sm:text-[14px] font-bold bg-[#D4D4D4] text-[#065A60]  px-1 py-1.5  flex justify-center items-center ">
                  Method
                </span>
                <span className="col-span-4 text-[12px] sm:text-[14px] font-bold bg-[#D4D4D4] text-[#065A60]  px-1 py-1.5  flex justify-center items-center ">
                  Reference
                </span>
                <span className="col-span-4 text-[12px] sm:text-[14px] font-bold bg-[#D4D4D4] text-[#065A60]  px-1 py-1.5  flex justify-center items-center ">
                  Notes
                </span>
              </div>

              <div className="flex flex-col">
                <div className=" grid grid-cols-[repeat(26,minmax(0,1fr))] gap-x-[1px]">
                  <span className="col-span-11 text-[11px] sm:text-[13px] tracking-wider bg-[#FFF5F5] text-[#1E3545] font-medium px-2 py-1.5 flex justify-center items-center">
                    {data?.invoice_date}
                  </span>
                  <span className="col-span-3 text-[12px] sm:text-[14px] font-medium bg-[#FFF5F5] text-[#1E3545]  px-1 py-1.5  flex justify-center items-center ">
                    {data?.grand_total}
                  </span>
                  <span className="col-span-4 text-[12px] sm:text-[14px] font-medium bg-[#FFF5F5] text-[#1E3545]  px-1 py-1.5  flex justify-center items-center ">
                    {"Cash"}
                  </span>
                  <span className="col-span-4 text-[12px] sm:text-[14px] font-medium bg-[#FFF5F5] text-[#1E3545]  px-1 py-1.5  flex justify-center items-center ">
                    -
                  </span>
                  <span className="col-span-4 text-[12px] sm:text-[14px] font-medium bg-[#FFF5F5] text-[#1E3545]  px-1 py-1.5  flex justify-center items-center ">
                    -
                  </span>
                </div>
              </div>

              <div className=" mt-4 grid grid-cols-[repeat(26,minmax(0,1fr))] gap-x-[1px]">
                <span className="col-span-3 text-[12px] sm:text-[14px] font-bold bg-[#82A6A2] text-[#FFFFFF]  px-2 py-1.5 flex  items-center">
                  External
                </span>
                <span className="col-[span_23/span_23] text-[10px] sm:text-[12px] font-bold bg-[#D4D4D4]  px-2 py-1.5 flex  items-center"></span>
              </div>

              <div>
                <div className="grid grid-cols-[repeat(26,minmax(0,1fr))] grid-rows-4 gap-x-[6px] gap-y-[4px]">
                  <div className="col-[span_15/span_15] row-span-4 bg-white border-[2px] border-[#82A6A2] text-[#757575] py-2 px-5  flex  gap-y-1">
                    <span className=" text-gray-500 text-[12px] sm:text-[14px] ">
                      Thank You
                    </span>
                  </div>
                  <div className="col-span-7 row-span-4 text-[10px] sm:text-[12px] font-bold  text-green-700  flex flex-col gap-y-1">
                    <span className=" bg-[#D4D4D4] text-[#065A60]  p-2">
                      Total
                    </span>
                    <span className=" bg-[#D4D4D4] text-[#065A60]  p-2">
                      Discount
                    </span>
                    <span className=" bg-[#D4D4D4] text-[#065A60]  p-2">
                      VAT Amount
                    </span>
                    <span className=" bg-[#D4D4D4] text-[#065A60]  p-2">
                      Total Net Amount
                    </span>
                  </div>

                  <div className="col-span-4 row-span-4 text-[10px] sm:text-[12px] font-normal  text-[#1E3545]  flex flex-col gap-y-1">
                    <span className=" bg-[#FFF5F5] p-2 text-center">
                      {data?.subtotal} AED
                    </span>
                    <span className=" bg-[#FFF5F5] p-2 text-center">
                      {data?.discount_amount} AED
                    </span>
                    <span className=" bg-[#FFF5F5] p-2 text-center">
                      {data?.tax_amount} AED
                    </span>
                    <span className=" bg-[#FFF5F5] p-2 text-center">
                      {data?.grand_total} AED
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mx-5 mt-8 flex justify-between text-[#065A60]">
              <div className=" flex flex-col gap-y-16 w-1/2  ">
                <p className=" text-[10px] sm:text-[12px] font-bold ">
                  Recipient`s signature
                </p>
                <div className=" border-[1px] border-[#1E3545]"></div>
              </div>
              <div className=" flex flex-col  gap-y-16 w-1/2 ms-[50%]   ">
                <p className=" text-[10px] sm:text-[12px] font-bold ">
                  Customer signature
                </p>
                <div className=" border-[1px] border-[#1E3545]"></div>
              </div>
            </div>

            <div className="mx-5  mt-12 border-t-[2px] border-[#1E3545] pt-2  flex justify-between text-[#065A60]  ">
              <span className=" text-[9px] sm:text-[11px] font-semibold   ">
                AlRashidiya3–ShopNo.3 - OppositeLadiesPark -Ajman-U.A.E
              </span>
              <span className="text-[9px] sm:text-[11px] font-semibold">
                www.mydomain.com{" "}
              </span>
              <span className="text-[9px] sm:text-[11px] font-semibold">
                omarcarsuae@gmail.com
              </span>
              <span className="text-[9px] sm:text-[11px] font-semibold">
                +971551234567
              </span>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default Invoice2;
