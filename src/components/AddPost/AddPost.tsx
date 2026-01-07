import {useState} from "react";
import type {PostMutation} from "../../types";
import axiosApi from "../../axiosApi.ts";
import {useNavigate} from "react-router-dom";
import Spinner from "../../UI/Spinner/Spinner.tsx";

const AddPost = () => {
    const[loading, setLoading] = useState<boolean>(false);
    const navigate = useNavigate();
    const [form, setForm] = useState<PostMutation>({
        title: '',
        description: '',
        datetime: '',
    });

    const formSubmitHandler = async(e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const posts: PostMutation = {
            title: form.title,
            description: form.description,
            datetime: new Date().toISOString(),
        }

        try{
            if(form.title.trim().length > 0 && form.description.trim().length){
                await axiosApi.post('/posts.json', posts);
                navigate('/');
                setForm({title: '', description: '', datetime: ''});
            }
        }catch (e){
            console.log('error', e)
        } finally {
            setLoading(false);
        }
    }


    const onInputChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
        const {name, value} = e.target;
        setForm(prevState => ({
            ...prevState,
            [name]: value,
        }))
    }



    return (
     <>
         {loading && <Spinner/>}
         {!loading &&
             <form onSubmit={formSubmitHandler}>
             <div className="mb-3">
                 <label htmlFor="title" className="form-label">Title</label>
                 <input
                     type="text"
                     className="form-control"
                     id="title"
                     name='title'
                     value={form.title}
                     onChange={onInputChange}
                     required
                 />
             </div>
             <div className="mb-3">
                 <label htmlFor="description" className="form-label">Description</label>
                 <textarea
                     className="form-control"
                     name='description'
                     value={form.description}
                     onChange={onInputChange}
                     id="description"
                     required
                 />
             </div>
             <button type='submit' className='btn btn-outline-dark'>Save</button>
         </form>}
     </>
    );
};

export default AddPost;