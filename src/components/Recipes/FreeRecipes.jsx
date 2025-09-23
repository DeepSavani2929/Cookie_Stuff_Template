import React from "react";
import FeatureChild from "../Features/FeatureChild";
import recipe1 from "../../assets/images/feature1.png";
import recipe2 from "../../assets/images/feature2.png";
import recipe3 from "../../assets/images/feature3.jpg";
import { useSelector } from "react-redux";

const FreeRecipes = () => {
  const recipes = [
    {
      id: 10,
      image: recipe1,
      title: "Matar Paneer Veg",
      originalAmount: "5000",
      amount: "500",
      buttonText: "Free Course",
    },
    {
      id: 11,
      image: recipe2,
      title: "Variety of Juice",
      originalAmount: "5000",
      amount: "500",
    },
    {
      id: 12,
      image: recipe3,
      title: "Variety of pork bar",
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
    <div className="freerecipes">
      <div className="section-header">
        <h1>Free Recipes</h1>
      </div>
      <div className="foodcards">
        {recipes.map((ele, i) => {
          const quantity = getQuantity(ele.id);
          return (
            <>
              <FeatureChild key={i} fatureele={ele} quantity={quantity} />
            </>
          );
        })}
      </div>
      <button className="viewallbtn">
        <div>
          View All <span className="rightarrow">→</span>
        </div>
      </button>
    </div>
  );
};

export default FreeRecipes;
