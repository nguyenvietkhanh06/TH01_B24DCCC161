import React, {useState} from "react";

function Post({content}) {
  const [like, setLike] = useState(0);
  const [dislike, setDislike] = useState(0);

  return (
    <div style={{
        border: "1px solid black", 
        padding: 5, 
        marginBottom: 5,
        width: 350,
        marginLeft: 5,
        display: "flex",
        borderRadius: "4px"
        }
        }>
      <p>{content}</p>
      <button style={{marginRight: "5px", height: "25px", marginTop: "15px", marginLeft:"5px" }}  
        onClick={() => setLike(like + 1)}>👍 {like}</button>
      <button style={{marginRight: "5px", height: "25px", marginTop: "15px", marginLeft:"5px" }} 
        onClick={() => setDislike(dislike + 1)}>👎 {dislike}</button>
    </div>
  );
}

function PostFB() {
  return (
    <div>
      <Post content="Học ReactJS có khó không?" />
      <Post content="Props và State là gì?" />
      <Post content="Lập trình web có vui không?" />
    </div>
  );
}

export default PostFB;
