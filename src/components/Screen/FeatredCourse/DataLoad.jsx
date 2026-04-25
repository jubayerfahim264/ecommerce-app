import { useEffect, useState } from "react";
import Data from "../../../Featured/featuredDate.json";
import FeaturedCourse from "./FeaturedCourse";
const DataLoad = () => {
  const [data, setData] = useState([]);
  useEffect(() => {
    fetch("https://featureddata.tiiny.site/json/featuredDate")
      .then((res) => res.json())
      .then((data) => console.log(data));
  }, []);
  return (
    <>
      <div className="row">
        {data.map((products) => {
          <div key={products.id} className="col-md-3">
            <FeaturedCourse products={products} />
          </div>;
        })}
      </div>
    </>
  );
};

export default DataLoad;
