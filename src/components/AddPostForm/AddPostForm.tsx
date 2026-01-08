import {useState} from "react";
import type {PostMutation} from "../../types";
import axiosApi from "../../axiosApi.ts";
import {useNavigate} from "react-router-dom";
import Spinner from "../../UI/Spinner/Spinner.tsx";

interface Props {
    isEdit?: boolean;
    initialValuesForm?: PostMutation;
    postId?: string | null;
}

const AddPostForm: React.FC<Props> = ({isEdit = false,postId=null, initialValuesForm = {
        title: '',
        description: '',
        datetime: '',
    }
                                      }) => {
    const [loading, setLoading] = useState<boolean>(false);
    const navigate = useNavigate();
    const [form, setForm] = useState<PostMutation>(initialValuesForm);

    const formSubmitHandler = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            if (isEdit && postId) {
                await axiosApi.put(`/posts/${postId}.json`, {...form, datetime: new Date().toISOString()});
                navigate('/');
            } else {
                if (form.title.trim().length > 0 && form.description.trim().length) {
                    await axiosApi.post('/posts.json', {...form, datetime: new Date().toISOString()});
                    navigate('/');
                }
                setForm({title: '', description: '', datetime: ''});
            }
        } catch (e) {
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
                    <h2 className='text-center mb-3'>{isEdit ? 'Edit' : 'Add'} post</h2>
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
                    <button type='submit' className='btn btn-outline-dark'>
                        {isEdit ? 'Edit' : 'Save'}</button>
                </form>}
        </>
    );
};

export default AddPostForm;