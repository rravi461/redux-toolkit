import React from "react";
import { clearAllUser } from "../store/slices/userSlice";
import { useDispatch } from "react-redux";

const DeleteAllUsers = () => {
    const dispatch = useDispatch();

    const clearAllUsers = () => {
        dispatch(clearAllUser());
    }

    return(
        <>
            <div className="delete-container">
                <button className="delete-all-btn" onClick={() => clearAllUsers()}>Delete All Users</button>
            </div>
        </>
    );
};

export default DeleteAllUsers