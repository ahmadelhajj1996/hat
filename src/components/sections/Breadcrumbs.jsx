import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";

function Breadcrumbs({ title, show = true }) {
  const navigate = useNavigate();
  return (
    <div className=" fixed top-[68px] md:start-[72px] right-0 z-30 bg-white  inset-x-0  p-4 px-8 shadow-sm  flex items-center gap-x-2 ">
      <h1 className=" title md:text-xl">{title}</h1>
      {show && (
        <div className=" flex gap-x-2 description ">
          <span className=" scale-y-[150%] text-gray-500 ">|</span>
          <span
            className=" cursor-pointer description tracking-widest  "
            onClick={() => {
              navigate("/");
            }}
          >
            Dashboard
          </span>
          <div className=" scale-x-200">-</div>
          <span className=" tracking-widest"> {title}</span>
        </div>
      )}
    </div>
  );
}

Breadcrumbs.propTypes = {
  title: PropTypes.string,
  show: PropTypes.bool,
};

export default Breadcrumbs;
