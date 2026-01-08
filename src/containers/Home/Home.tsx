import {useCallback, useEffect, useState} from "react";
import axiosApi from "../../axiosApi.ts";
import Spinner from "../../UI/Spinner/Spinner.tsx";
import type {PostAPI, PostDataAPI} from "../../types";
import AllPosts from "../../components/AllPosts/AllPosts.tsx";

const Home = () => {
    const [loading, setLoading] = useState<boolean>(false);
    const [posts, setPosts] = useState<PostAPI[]>([]);

    const fetchPosts = useCallback(async () => {
        try {
            setLoading(true);
            const response = await axiosApi.get<PostDataAPI | null>('/posts.json');
            const postsData = response.data;
            if (postsData) {
                const postsId = Object.keys(postsData);
                const postArray = postsId.map(post => {
                    return {
                        ...postsData[post],
                        id: post,
                    }
                });
                setPosts(postArray);
            }


        } catch (e) {
            console.log(e)
        } finally {
            setLoading(false);
        }
    }, [])

    useEffect(() => {
        void fetchPosts()
    }, [fetchPosts])
    return (
        <>
            {loading && <Spinner/>}
            {!loading && posts.length === 0 && <h2 className='text-center'>No post!!! Please add new post!!!</h2>}
            {posts.length > 0 &&
                <AllPosts posts={posts}/>
            }

        </>
    );
};

export default Home;