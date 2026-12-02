import { Routes, Route } from "react-router-dom";
import AuthenticatedLayout from "../layouts/authenticated";
import PublicLayout from "../layouts/public";
import ProtectedRoute from "../layouts/ProtectedRoute";

import Login from "../pages/Login";

import Home from "../pages/Home";
import Categories from "../pages/Categories";
import Products from "../pages/Products";
import Product from "../pages/Product";
import ProductSuppliers from "../pages/ProductSuppliers";
import Suppliers from "../pages/Suppliers";
import Supplier from "../pages/Supplier";
import Customers from "../pages/Customers";
import Customer from "../pages/Customer";
import Inventory from "../pages/Inventory";

import Warehouses from "../pages/Warehouses";
import Warehouse from "../pages/Warehouse";
import WarehouseProduct from "../pages/WarehouseProduct";

import RFQs from "../pages/RFQs.jsx";
import RFQ from "../pages/RFQ.jsx";


import SaleRFQs from "../pages/SaleRFQs";
import SaleRFQ from "../pages/SaleRFQ";

import Quotation from '../pages/Quotation'
import PurchaseOrders from "../pages/PurchaseOrders";
import PurchaseOrder from "../pages/PurchaseOrder";
import Invoice from "../pages/Invoice";
import Receipts from "../pages/Receipts";
import Receipt from "../pages/Receipt";
import SaleOrders from "../pages/SaleOrders";
import SaleOrder from "../pages/SaleOrder";
import Shipments from "../pages/Shipments";
import Shipment from "../pages/Shipment";

// import Qutations from "../pages/Qutations";

import Departments from "../pages/Departments";
import Careers from "../pages/Careers";
import Employees from "../pages/Employees";
import Advances from "../pages/Advances";
import AllAdvances from "../pages/AllAdvances";

function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/login" element={<Login />} />
      </Route>
      <Route element={<AuthenticatedLayout />}>
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Home />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/categories/:id/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductSuppliers />} />
          <Route path="/products/:id/inventory" element={<Product />} />
          <Route path="/suppliers" element={<Suppliers />} />
          <Route path="/suppliers/:id" element={<Supplier />} />
          <Route path="/warehouses" element={<Warehouses />} />
          <Route path="/warehouses/:id/inventory" element={<Warehouse />} />

          <Route path="/inventory" element={<Inventory />} />

          <Route
            path="/warehouses/:id/inventory/:product_id"
            element={<WarehouseProduct />}
          />

          <Route path="/rfqs" element={<RFQs />} />
          <Route path="/purchase-rfqs/:batch_number" element={<RFQ />} />

          <Route path="/sales-rfqs" element={<SaleRFQs />} />

          <Route path="/sales-rfqs/:batch_number" element={<SaleRFQ />} />


          <Route path="/quotations/:batch_number" element={<Quotation />} />

          <Route path="/purchase-orders" element={<PurchaseOrders />} />
          <Route
            path="/purchase-orders/:id/items"
            element={<PurchaseOrder />}
          />

          <Route path="/purchase-orders/:id/invoices" element={<Invoice />} />
          

          <Route path="/purchase-orders/:id/receipts" element={<Receipts />} />
          <Route
            path="/purchase-orders/:id/receipts/:receipt_id"
            element={<Receipt />}
          />

          <Route path="/sale-orders" element={<SaleOrders />} />
          <Route path="/sale-orders/:id/items" element={<SaleOrder />} />
          <Route path="/sale-orders/:id/shipments" element={<Shipments />} />
          <Route
            path="/sale-orders/:id/shipments/:shipment_id"
            element={<Shipment />}
          />
          <Route path="/sale-orders/:id/invoices" element={<Invoice />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/customers/:id" element={<Customer />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/departments/:id/careers" element={<Careers />} />
          <Route path="/employees" element={<Employees />} />
          <Route path="/employees/:id" element={<Advances />} />
          <Route path="/advances" element={<AllAdvances />} />
          {/* <Route path="*" element={<Navigate to="/" replace />} /> */}
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
