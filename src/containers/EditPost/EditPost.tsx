import AddPostForm from "../../components/AddPostForm/AddPostForm.tsx";
import type {PostMutation} from "../../types";
import {useCallback, useEffect, useState} from "react";
import axiosApi from "../../axiosApi.ts";
import {useParams} from "react-router-dom";
import Spinner from "../../UI/Spinner/Spinner.tsx";

const EditPost = () => {
    const params = useParams<{ id: string }>()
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

    let form = (posts && <AddPostForm isEdit={true} initialValuesForm={posts} postId={params.id}/>)
    if (loading) form = (<Spinner/>)

    return (
        <>
            {form}
        </>
    );
};

export default EditPost;