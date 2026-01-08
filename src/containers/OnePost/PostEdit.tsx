import dayjs from "dayjs";
import {NavLink, useNavigate, useParams} from "react-router-dom";
import type {PostMutation} from "../../types";
import axiosApi from "../../axiosApi.ts";

interface Props {
    posts: PostMutation;
}

const PostEdit: React.FC<Props> = ({posts}) => {
    const params = useParams();
    const navigate = useNavigate();


    const remove = async () => {
        await axiosApi.delete(`/posts/${params.id}.json`);
        navigate('/')
    }
    return (
        <div className="card w-100 mb-3">
            <div className="card-body">
                <span className="card-title text-secondary ">
                    {dayjs(posts.datetime).format('DD.MM.YY hh:mm:ss A')}
                </span>
                <p className="card-text mt-3">{posts.title}</p>
                <p className="card-text mt-3">{posts.description}</p>
                <NavLink to={`edit`} type='button' className='btn btn-primary me-2'>Edit post</NavLink>
                <button type='button' onClick={remove} className='btn btn-danger me-2'>Delete post</button>
            </div>
        </div>
    );
};

export default PostEdit;