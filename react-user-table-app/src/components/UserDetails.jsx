import React from "react";
import DeleteAllUsers from "./DeleteAllUsers";
import { fakeUserData } from "../api";
import { useDispatch } from "react-redux";
import { addUser } from "../store/slices/userSlice";
import DisplayUsers from "./DisplayUsers";

const UserDetails = () => {
    const dispatch = useDispatch();

    const addNewUser = (payload) => {
        console.log(payload);
        dispatch(addUser(payload));
    };

    return(
        <>
            <div className="content">
                <div className="admin-table">
                    <div className="admin-header">
                        <div className="admin-subtitle">List of User Details</div>
                        <button className="add-user-btn" onClick={() => addNewUser(fakeUserData())}>Add New Users</button>
                    </div>
                </div>
                <ul className="user-list">
                    <DisplayUsers />
                </ul>
                <hr />
                <DeleteAllUsers />
            </div>
        </>
    );
};

export default UserDetails;