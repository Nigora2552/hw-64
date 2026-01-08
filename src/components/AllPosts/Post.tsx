import React from 'react';
import type {PostAPI} from "../../types";
import dayjs from "dayjs";
import {NavLink} from "react-router-dom";

interface Props {
    post: PostAPI;
}

const Post: React.FC<Props> = ({post}) => {

    return (
        <div className="card-body">
            <span className="card-title text-secondary ">
                {dayjs(post.datetime).format('DD.MM.YY hh:mm:ss A')}</span>
            <p className="card-text mt-3">{post.title}</p>
            <NavLink to={`/posts/${post.id}`} className='btn btn-outline-dark'>Read more</NavLink>
        </div>
    );
};

export default Post;