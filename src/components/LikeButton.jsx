import React, { Component, useEffect } from "react";
import { useState } from "react";

export default function LikeButton(){

    const [likes, setLikes] = useState(() =>{
        const savedLikes = localStorage.getItem('likes')
        const numberLikes = Number(savedLikes)
        return Number.isNaN(numberLikes) ? 0 : numberLikes;
    })

     useEffect(() =>{
     localStorage.setItem("likes", likes);
    }, [likes])

    const addLike = () => {
    setLikes(likes + 1)
  };
  return(
    <div>
        <h2>Likes: {likes}</h2>
        <button onClick={addLike}>Like ❤️</button>
      </div>
  )
}


// class LikeButto extends Component {

//   state = {
//     likes: 0,
//   };

//   componentDidMount() {
//     const saved = localStorage.getItem("likes");
//     if (saved) {
//       this.setState({ likes: Number(saved) });
//     }
//   }

//   componentDidUpdate(_, prevState) {
//     if (prevState.likes !== this.state.likes) {
//       localStorage.setItem("likes", this.state.likes);
//     }
//   }

//   addLike = () => {
//     this.setState({ likes: this.state.likes + 1 });
//   };

//   render() {
//     return (
//       <div>
//         <h2>Likes: {this.state.likes}</h2>
//         <button onClick={this.addLike}>Like ❤️</button>
//       </div>
//     );
//   }
// }

// export default LikeButton;