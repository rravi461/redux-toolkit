import { useSelector, useDispatch } from "react-redux";
import { FaTrash } from "react-icons/fa";
import { deleteUser } from "../store/slices/userSlice";

const DisplayUsers = () => {
    const dispatch = useDispatch();

    const data = useSelector((state) => {
        return state.users;
    });

    // console.log(data);

    const handleDeleteUser = (id) => {
        dispatch(deleteUser(id))
    }

    return (
        <>
            {data.map((user, id) => {
                return (
                    <li className="user-item" key={id} >
                        {user}
                        <button className="btn delete-btn" onClick={() => handleDeleteUser(id) }>
                            <FaTrash className="delete-icon" />
                        </button>
                    </li>
                );
            })}
        </>
    )
}

export default DisplayUsers;