import React from "react";

function Card({username}) {
    console.log(username);
        
  return (
    <div className="flex gap-4">
      <div className="avatar">
        <div className="w-24 rounded-xl">
          <img
            src="https://img.daisyui.com/images/profile/demo/yellingwoman@192.webp"
            alt="Woman Avatar"
          />
          <h6>{username}</h6>
        </div>
      </div>
      <div className="avatar">
        <div className="w-24 rounded-full">
          <img
            src="https://img.daisyui.com/images/profile/demo/yellingcat@192.webp"
            alt="Cat Avatar"
          />
        </div>
      </div>
    </div>
  );
}

export default Card;
