import {Outlet, useParams} from "react-router-dom";
import {useCallback, useEffect, useState} from "react";
import axiosApi from "../../axiosApi.ts";
import type {PostMutation} from "../../types";
import Spinner from "../../UI/Spinner/Spinner.tsx";
import PostEdit from "./PostEdit.tsx";


const OnePost = () => {
    const params = useParams<{id: string}>();
    const [posts, setPosts] = useState<PostMutation | null>(null);
    const [loading, setLoading] = useState<boolean>(false);


    const getOnePost = useCallback(async (id: string) => {
        try {
            setLoading(true);
            const response = await axiosApi<PostMutation | null>(`/posts/${id}.json`);
            const postObj = response.data;
            if (postObj) {
                setPosts(postObj);
            }
        } finally {
            setLoading(false)
        }

    }, [])

    useEffect(() => {
        if (params.id) {
            void getOnePost(params.id)
        }
    }, [params.id, getOnePost]);

    return (
        <div className='w-75 mx-auto'>
            {loading && (<Spinner/>)}
            {!loading && posts &&
                <>
                <PostEdit posts={posts}/>
                    <Outlet/>
                </>
            }
        </div>
    );
};

export default OnePost;