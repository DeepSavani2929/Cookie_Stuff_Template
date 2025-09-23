import React from "react";
import FeatureChild from "../Features/FeatureChild";
import healthy1 from "../../assets/images/feature4.jpg";
import healthy2 from "../../assets/images/feature5.jpg";
import healthy3 from "../../assets/images/feature6.jpg";
import { useSelector } from "react-redux";

const HealthyRecipes = () => {
  const healthy = [
    {
      id: 7,
      image: healthy1,
      title: "Variety of rice",
      originalAmount: "5000",
      amount: "500",
      buttonText: "Free Course",
    },
    {
      id: 8,
      image: healthy2,
      title: "Healthy Salad",
      originalAmount: "5000",
      amount: "500",
    },
    {
      id: 9,
      image: healthy3,
      title: "Soup and Curry",
      originalAmount: "5000",
      amount: "500",
      buttonText: "Free Course",
    },
  ];

  const productQuantities = useSelector(
    (state) => state.cart.productQuantities
  );

  const getQuantity = (id) => productQuantities[id] || 1;

  return (
    <div className="healthy-recipes">
      <div className="recipessection">
        <div className="sectionHeader">
          <h1>Healthy & Tasty Recipes</h1>
        </div>

        <div className="recipes">
          <div className="foodcards">
            {healthy.map((ele, i) => {
              const quantity = getQuantity(ele.id);
              return (
                <>
                  <FeatureChild key={i} fatureele={ele} quantity={quantity} />
                </>
              );
            })}
          </div>
        </div>

        <button className="viewallbtn">
          View All <span className="rightarrow">→</span>
        </button>
      </div>
    </div>
  );
};

export default HealthyRecipes;
