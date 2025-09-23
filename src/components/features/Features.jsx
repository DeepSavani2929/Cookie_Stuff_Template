import { useSelector } from "react-redux";
import feature1 from "../../assets/images/feature1.png";
import feature2 from "../../assets/images/feature2.png";
import feature3 from "../../assets/images/feature3.jpg";
import feature4 from "../../assets/images/feature4.jpg";
import feature5 from "../../assets/images/feature5.jpg";
import feature6 from "../../assets/images/feature6.jpg";
import FeatureChild from "./FeatureChild.jsx";
import React from "react";

const Features = () => {
  const features = [
    {
      id:1,
      image: feature1,
      title: "All in one Pack",
      originalAmount: "5000",
      amount: "500",
      buttonText: "Free Course",
    },
    {
      id: 2,
      image: feature2,
      title: "Variety of Juice",
      originalAmount: "5000",
      amount: "500",
    },
    {
      id:3,
      image: feature3,
      title: "Variety of pork bar",
      originalAmount: "5000",
      amount: "500",
      buttonText: "Certified Course",
    },
    {
      id:4,
      image: feature4,
      title: "Noodles with veggies",
      originalAmount: "5000",
      amount: "500",
    },
    {
      id:5,
      image: feature5,
      title: "Pan Cake with banana",
      originalAmount: "5000",
      amount: "500",
      buttonText: "Certified Course",
    },
    {
      id:6,
      image: feature6,
      title: "Variety of mix nuts",
      originalAmount: "5000",
      amount: "500",
    },
  ];

  const productQuantities = useSelector((state) => state.cart.productQuantities);

 const getQuantity = (id) => productQuantities[id] || 1;

  return (
    <div className="featured">
      <div className="innerfeatures">
        <div className="features">
          <div className="featureheaderInner">
            <h1>Featured</h1>
            <p>
              We Specialise in organising Professional{" "}
              <div className="training">Training Courses</div>
            </p>
          </div>
          <div className="foodcards">
            {features.map((ele, i) => {
              const quantity = getQuantity(ele.id); 
              return (
                <FeatureChild key={i} fatureele={ele} quantity={quantity} />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;
