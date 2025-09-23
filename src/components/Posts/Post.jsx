import React from "react";
import PostChild from "./PostChild";
import cookfood from "../../assets/images/cookfood.png";
import cookinglife from "../../assets/images/cookinglife.png";
import spicyfood from "../../assets/images/spicyfood.png";

const Post = () => {
  const posts = [
    {
      title: "Chef Cooking Life",
      date: "March 11, 2022",
      comments: "No Comments",
      pera: "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident",
      button: "READ MORE »",
      postedImage: cookinglife,
    },

    {
      title: "Cool way to cook food",
      date: "March 11, 2022",
      comments: "No Comments",
      pera: "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident",
      button: "READ MORE »",
      postedImage: cookfood,
    },

    {
      title: "Chef Cooking Life",
      date: "March 11, 2022",
      comments: "No Comments",
      pera: "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident",
      button: "READ MORE »",
      postedImage: spicyfood,
    },
  ];

  return (
    <>
      <div className="allposts">
        <div className="postheader">
          <h1>Read Our Post</h1>
          <p>We Specialise in organising Professional Traning Courses</p>
        </div>

        <div className="posts">
          {posts.map((post, i) => {
            return (
              <>
                <PostChild key={i} post={post} />
              </>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Post;
