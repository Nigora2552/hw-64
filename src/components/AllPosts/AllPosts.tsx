import React from 'react';
import type {PostAPI} from "../../types";
import Post from "./Post.tsx";

interface Props {
    posts: PostAPI[];
}

const AllPosts: React.FC<Props> = ({posts}) => {

    return (
        <>
            {posts.map(post => {
                return (
                    <div className="card w-100 mb-3" key={post.id}>
                        <Post post={post}/>
                    </div>
                )
            })}
        </>
    );
};

export default AllPosts;