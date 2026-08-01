import Button from "./forms/Button";
import { Plus, Search  } from "lucide-react";
import PerPage from "./PerPage";
import LabeledSelect from "./ExportSelect";
import Input from "./forms/Input";
import Select from "./forms/Select";

function Control({
  filterable = false,
  selectedLabel,
  options,
  selected,
  setSelected,
  // onSelectedChange,
  search,
  setSearch,
  // onClickPostfix,
  rowsPerPage,
  setRowsPerPage,
  exportExcel,
  exportPdf,
  withAdd = true,
  onAdd,
  title,
}) {
  return (
    <div className=" w-full rounded-2xl bg-white p-10 px-4 md:px-10 grid grid-cols-1 sm:grid-cols-2  lg:grid-cols-3 xl:grid-cols-4 gap-4 gap-y-6  items-center">
      {filterable && (
        <Select
          label={selectedLabel}
          options={options}
          name={"selected"}
          value={selected}
          onChange={setSelected}
          className=" h-9"
          required={false}
        />
      )}

      <Input
        name="search"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
        }}
        label="Search : "
        placeholder="Search here..."
        className="field"
        prefix={<Search size={18} color="gray" />}
        required={false}
        
      />

      <div
        className={` sm:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-x-2 md:gap-x-4 gap-y-6 justify-center items-center`}
      >
        <PerPage
          value={rowsPerPage}
          options={[5, 10, 15, 20]}
          onChange={setRowsPerPage}
        />
        <LabeledSelect
          label="Export as : "
          value=""
          options={[
            { value: "", label: "select" },
            { value: "excel", label: "Excel" },
            { value: "pdf", label: "PDF" },
          ]}
          onChange={(type) => {
            if (type === "excel") exportExcel();
            if (type === "pdf") exportPdf();
          }}
        />

        {withAdd && (
          <Button
            className=" col-span-2 sm:col-span-1 mt-8 rounded-md gradient-bg"
            title={title}
            Icon={Plus}
            onClick={onAdd}
          />
        )}
      </div>
    </div>
  );
}

export default Control;
